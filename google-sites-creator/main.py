#!/usr/bin/env python3
"""
Google Sites Creator - Mass create Google Sites in a tiered backlink structure.

Usage:
    python main.py --config config/config.yaml
    python main.py --config config/config.yaml --dry-run
    python main.py --config config/config.yaml --tier 2
"""

import json
import logging
import sys
from pathlib import Path

import click
import yaml
from rich.console import Console
from rich.table import Table
from rich.panel import Panel
from rich.progress import Progress, SpinnerColumn, TextColumn
from rich.logging import RichHandler

from modules.auth import get_sites_service
from modules.site_creator import SiteCreator
from modules.tier_manager import TierManager
from modules.content import generate_site_title, generate_page_content


console = Console()


def setup_logging(config: dict):
    """Configure logging based on config settings."""
    log_config = config.get("logging", {})
    level = getattr(logging, log_config.get("level", "INFO").upper(), logging.INFO)
    log_file = log_config.get("file", "sites_creator.log")

    logging.basicConfig(
        level=level,
        format="%(message)s",
        datefmt="[%X]",
        handlers=[
            RichHandler(console=console, rich_tracebacks=True),
            logging.FileHandler(log_file),
        ],
    )


def load_config(config_path: str) -> dict:
    """Load and validate configuration from YAML file."""
    path = Path(config_path)
    if not path.exists():
        console.print(f"[red]Config file not found: {config_path}[/red]")
        console.print(
            "[yellow]Copy config/config.example.yaml to config/config.yaml "
            "and fill in your values.[/yellow]"
        )
        sys.exit(1)

    with open(path) as f:
        config = yaml.safe_load(f)

    # Validate required fields
    if not config.get("google", {}).get("credentials_file"):
        console.print("[red]Missing google.credentials_file in config[/red]")
        sys.exit(1)

    return config


def display_plan(config: dict):
    """Display the planned site creation structure."""
    tiers = config.get("tiers", {})
    content = config.get("content", {})

    console.print(Panel.fit(
        "[bold cyan]Google Sites Creator - Tiered Backlink Builder[/bold cyan]",
        border_style="cyan",
    ))

    table = Table(title="Planned Structure")
    table.add_column("Tier", style="bold")
    table.add_column("Count", justify="right")
    table.add_column("Role")
    table.add_column("Links To")
    table.add_column("Links/Site", justify="right")

    t1 = tiers.get("tier_1", {})
    t2 = tiers.get("tier_2", {})
    t3 = tiers.get("tier_3", {})

    table.add_row(
        "[green]Tier 1[/green]",
        str(t1.get("count", 1)),
        "Money Sites",
        "-",
        "-",
    )
    table.add_row(
        "[yellow]Tier 2[/yellow]",
        str(t2.get("count", 5)),
        "Buffer Sites",
        "Tier 1",
        str(t2.get("links_per_site_to_upper_tier", 2)),
    )
    table.add_row(
        "[red]Tier 3[/red]",
        str(t3.get("count", 15)),
        "Support Sites",
        "Tier 2",
        str(t3.get("links_per_site_to_upper_tier", 3)),
    )

    console.print(table)

    total = (
        t1.get("count", 1)
        + t2.get("count", 5)
        + t3.get("count", 15)
    )
    pages = total * content.get("pages_per_site", 3)
    console.print(f"\n[bold]Total sites:[/bold] {total}")
    console.print(f"[bold]Total pages:[/bold] {pages}")
    console.print(f"[bold]Niche:[/bold] {content.get('niche', 'N/A')}")
    console.print(f"[bold]Keywords:[/bold] {', '.join(content.get('keywords', []))}")


def display_report(report: dict):
    """Display the final creation report."""
    console.print("\n")
    console.print(Panel.fit(
        "[bold green]Creation Complete![/bold green]",
        border_style="green",
    ))

    summary = report.get("summary", {})
    console.print(f"[bold]Total sites created:[/bold] {summary.get('total_sites', 0)}")

    for tier_name, sites in report.get("tiers", {}).items():
        if not sites:
            continue
        table = Table(title=f"{tier_name.replace('_', ' ').title()}")
        table.add_column("Site Name")
        table.add_column("URL")
        table.add_column("Links To")

        for site in sites:
            links = ", ".join(site.get("links_to", [])) or "-"
            table.add_row(
                site.get("name", ""),
                site.get("url", ""),
                links[:80] + "..." if len(links) > 80 else links,
            )
        console.print(table)

    # Save report to file
    report_path = "creation_report.json"
    with open(report_path, "w") as f:
        json.dump(report, f, indent=2)
    console.print(f"\n[dim]Full report saved to {report_path}[/dim]")


@click.command()
@click.option(
    "--config", "-c",
    default="config/config.yaml",
    help="Path to configuration file",
)
@click.option(
    "--dry-run", "-d",
    is_flag=True,
    help="Show planned structure without creating sites",
)
@click.option(
    "--tier", "-t",
    type=int,
    default=None,
    help="Only build a specific tier (1, 2, or 3)",
)
def main(config: str, dry_run: bool, tier: int | None):
    """Mass create Google Sites in a tiered backlink structure."""
    cfg = load_config(config)
    setup_logging(cfg)

    display_plan(cfg)

    if dry_run:
        console.print("\n[yellow]Dry run mode - no sites will be created.[/yellow]")

        # Show sample content
        content_cfg = cfg.get("content", {})
        niche = content_cfg.get("niche", "general")
        keywords = content_cfg.get("keywords", [niche])

        console.print("\n[bold]Sample generated content:[/bold]")
        sample = generate_page_content(niche, keywords, 0)
        console.print(Panel(
            sample["body"],
            title=sample["title"],
            border_style="dim",
        ))
        return

    # Confirm before proceeding
    if not click.confirm("\nProceed with site creation?"):
        console.print("[yellow]Aborted.[/yellow]")
        return

    # Authenticate
    google_cfg = cfg.get("google", {})
    with console.status("[bold green]Authenticating with Google..."):
        drive_service, creds = get_sites_service(
            credentials_file=google_cfg["credentials_file"],
            scopes=google_cfg.get("scopes", ["https://www.googleapis.com/auth/sites"]),
        )

    console.print("[green]Authenticated successfully![/green]")

    # Create sites
    timing = cfg.get("timing", {})
    creator = SiteCreator(
        creds=creds,
        drive_service=drive_service,
        delay_between_pages=timing.get("delay_between_pages_seconds", 3),
    )

    manager = TierManager(site_creator=creator, config=cfg)
    report = manager.build_all_tiers()

    display_report(report)


if __name__ == "__main__":
    main()
