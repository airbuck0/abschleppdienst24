"""
Tiered Link Structure Manager.

Manages the creation and interlinking of sites across multiple tiers.

Tier Structure:
  Tier 3 (Support sites) --> Tier 2 (Buffer sites) --> Tier 1 (Money sites)

Each lower tier links up to sites in the tier above it,
creating a pyramid-like backlink structure.
"""

import logging
import random
import time
import json
from pathlib import Path

from .content import generate_site_title, generate_page_content
from .site_creator import SiteCreator


logger = logging.getLogger(__name__)

STATE_FILE = "creation_state.json"


class TierManager:
    """Orchestrates the tiered site creation and linking process."""

    def __init__(self, site_creator: SiteCreator, config: dict):
        self.creator = site_creator
        self.config = config
        self.tiers: dict[int, list[dict]] = {1: [], 2: [], 3: []}
        self.timing = config.get("timing", {})
        self._load_state()

    def _load_state(self):
        """Load previously created sites from state file for resume support."""
        if Path(STATE_FILE).exists():
            try:
                with open(STATE_FILE) as f:
                    state = json.load(f)
                self.tiers = {int(k): v for k, v in state.get("tiers", {}).items()}
                logger.info(
                    f"Resumed state: T1={len(self.tiers[1])}, "
                    f"T2={len(self.tiers[2])}, T3={len(self.tiers[3])}"
                )
            except (json.JSONDecodeError, KeyError) as e:
                logger.warning(f"Could not load state file: {e}")

    def _save_state(self):
        """Save current progress to state file."""
        state = {"tiers": self.tiers}
        with open(STATE_FILE, "w") as f:
            json.dump(state, f, indent=2)

    def build_all_tiers(self) -> dict:
        """Build all tiers from top (Tier 1) to bottom (Tier 3).

        Creates sites in order: Tier 1 first, then Tier 2 linking to Tier 1,
        then Tier 3 linking to Tier 2.
        """
        tier_configs = self.config.get("tiers", {})
        content_config = self.config.get("content", {})
        niche = content_config.get("niche", "general")
        keywords = content_config.get("keywords", [niche])
        pages_per_site = content_config.get("pages_per_site", 3)

        # Build Tier 1 (Money sites)
        logger.info("=== Building Tier 1 (Money Sites) ===")
        t1_config = tier_configs.get("tier_1", {})
        self._build_tier(
            tier_num=1,
            count=t1_config.get("count", 1),
            prefix=t1_config.get("prefix", "main"),
            niche=niche,
            keywords=keywords,
            pages_per_site=pages_per_site,
            backlink_targets=None,
            links_per_site=0,
        )

        delay = self.timing.get("delay_between_tiers_seconds", 30)
        logger.info(f"Waiting {delay}s before next tier...")
        time.sleep(delay)

        # Build Tier 2 (Buffer sites) -> links to Tier 1
        logger.info("=== Building Tier 2 (Buffer Sites) ===")
        t2_config = tier_configs.get("tier_2", {})
        self._build_tier(
            tier_num=2,
            count=t2_config.get("count", 5),
            prefix=t2_config.get("prefix", "buffer"),
            niche=niche,
            keywords=keywords,
            pages_per_site=pages_per_site,
            backlink_targets=self.tiers[1],
            links_per_site=t2_config.get("links_per_site_to_upper_tier", 2),
        )

        logger.info(f"Waiting {delay}s before next tier...")
        time.sleep(delay)

        # Build Tier 3 (Support sites) -> links to Tier 2
        logger.info("=== Building Tier 3 (Support Sites) ===")
        t3_config = tier_configs.get("tier_3", {})
        self._build_tier(
            tier_num=3,
            count=t3_config.get("count", 15),
            prefix=t3_config.get("prefix", "support"),
            niche=niche,
            keywords=keywords,
            pages_per_site=pages_per_site,
            backlink_targets=self.tiers[2],
            links_per_site=t3_config.get("links_per_site_to_upper_tier", 3),
        )

        self._save_state()
        return self._generate_report()

    def _build_tier(
        self,
        tier_num: int,
        count: int,
        prefix: str,
        niche: str,
        keywords: list[str],
        pages_per_site: int,
        backlink_targets: list[dict] | None,
        links_per_site: int,
    ):
        """Build all sites for a single tier."""
        existing_count = len(self.tiers[tier_num])
        remaining = count - existing_count

        if remaining <= 0:
            logger.info(f"Tier {tier_num} already complete ({existing_count}/{count})")
            return

        logger.info(
            f"Building {remaining} sites for Tier {tier_num} "
            f"(already have {existing_count})"
        )

        site_delay = self.timing.get("delay_between_sites_seconds", 10)

        for i in range(existing_count, count):
            title = generate_site_title(niche, prefix, i)

            try:
                site_info = self.creator.create_site(title)
                self.creator.make_site_public(site_info["id"])

                # Generate backlinks for this site's content
                backlinks = self._select_backlink_targets(
                    backlink_targets, links_per_site, keywords
                )

                # Create pages for this site
                for page_idx in range(pages_per_site):
                    page_backlinks = backlinks if page_idx == 0 else []
                    page_content = generate_page_content(
                        niche=niche,
                        keywords=keywords,
                        page_index=page_idx,
                        backlinks=page_backlinks,
                    )

                    self.creator.add_page_to_site(
                        site_id=site_info["id"],
                        page_title=page_content["title"],
                        page_body=page_content["body"],
                    )

                    page_delay = self.timing.get("delay_between_pages_seconds", 3)
                    time.sleep(page_delay)

                site_info["backlinks_to"] = [
                    bl.get("url") for bl in backlinks
                ]
                self.tiers[tier_num].append(site_info)
                self._save_state()

                logger.info(
                    f"Tier {tier_num} progress: "
                    f"{len(self.tiers[tier_num])}/{count}"
                )

                if i < count - 1:
                    time.sleep(site_delay)

            except Exception as e:
                logger.error(
                    f"Failed to create site {i + 1} in Tier {tier_num}: {e}"
                )
                self._save_state()
                continue

    def _select_backlink_targets(
        self,
        targets: list[dict] | None,
        count: int,
        keywords: list[str],
    ) -> list[dict]:
        """Select which upper-tier sites to link to."""
        if not targets or count == 0:
            return []

        selected = []
        available = list(targets)

        for _ in range(min(count, len(available))):
            target = random.choice(available)
            anchor = random.choice(keywords) if keywords else target.get("name", "")
            selected.append({
                "url": target.get("url", ""),
                "anchor": anchor,
                "site_id": target.get("id", ""),
            })

        return selected

    def _generate_report(self) -> dict:
        """Generate a summary report of all created sites and links."""
        report = {
            "summary": {
                "tier_1_count": len(self.tiers[1]),
                "tier_2_count": len(self.tiers[2]),
                "tier_3_count": len(self.tiers[3]),
                "total_sites": sum(len(v) for v in self.tiers.values()),
            },
            "tiers": {},
        }

        for tier_num, sites in self.tiers.items():
            report["tiers"][f"tier_{tier_num}"] = [
                {
                    "name": s.get("name"),
                    "url": s.get("url"),
                    "links_to": s.get("backlinks_to", []),
                }
                for s in sites
            ]

        return report
