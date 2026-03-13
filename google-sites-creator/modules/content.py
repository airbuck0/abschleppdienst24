"""
Content Generation Module.

Generates unique content for each site and page using templates and keyword spinning.
"""

import random
import re
from pathlib import Path

from jinja2 import Environment, FileSystemLoader


TEMPLATES_DIR = Path(__file__).parent.parent / "templates"


def spin_text(text: str) -> str:
    """Simple spintax processor. Resolves {option1|option2|option3} patterns."""
    pattern = r"\{([^{}]+)\}"
    while re.search(pattern, text):
        text = re.sub(pattern, lambda m: random.choice(m.group(1).split("|")), text)
    return text


def generate_site_title(niche: str, prefix: str, index: int) -> str:
    """Generate a unique site title."""
    templates = [
        "{niche} {adjective} Guide",
        "{adjective} {niche} Resources",
        "{niche} {adjective} Hub",
        "The {adjective} {niche} Portal",
        "{niche} {adjective} Center",
        "All About {niche} - {adjective} Info",
        "{adjective} {niche} Directory",
        "{niche} Knowledge {adjective}",
    ]
    adjectives = [
        "Ultimate", "Complete", "Expert", "Professional", "Trusted",
        "Premium", "Essential", "Comprehensive", "Leading", "Top",
        "Best", "Reliable", "Quality", "Advanced", "Modern",
        "Superior", "Prime", "Elite", "Master", "Pro",
    ]
    template = templates[index % len(templates)]
    adjective = adjectives[index % len(adjectives)]
    return template.format(niche=niche, adjective=adjective)


def generate_page_content(
    niche: str,
    keywords: list[str],
    page_index: int,
    backlinks: list[dict] | None = None,
) -> dict:
    """Generate content for a single page including title, body, and embedded backlinks."""
    page_types = [
        {"title": "About {niche}", "type": "about"},
        {"title": "{niche} Guide", "type": "guide"},
        {"title": "{niche} Resources", "type": "resources"},
        {"title": "{niche} Tips & Tricks", "type": "tips"},
        {"title": "{niche} FAQ", "type": "faq"},
    ]

    page_type = page_types[page_index % len(page_types)]
    title = page_type["title"].format(niche=niche)

    paragraphs = _generate_paragraphs(niche, keywords, page_type["type"])

    # Embed backlinks naturally into content
    if backlinks:
        paragraphs = _embed_backlinks(paragraphs, backlinks, keywords)

    body_html = "\n".join(f"<p>{p}</p>" for p in paragraphs)

    return {
        "title": title,
        "body": body_html,
    }


def _generate_paragraphs(niche: str, keywords: list[str], page_type: str) -> list[str]:
    """Generate content paragraphs with spintax variation."""
    intro_templates = [
        "{{Welcome to|Discover|Explore}} our {comprehensive|complete|detailed} "
        "{niche} {{resource|guide|information center}}. "
        "{{We provide|Here you'll find|We offer}} "
        "{{valuable|useful|essential}} information about {keyword}.",

        "{{Looking for|Need|Searching for}} {{reliable|trustworthy|quality}} "
        "information about {niche}? {{You've come to the right place|Look no further|"
        "We've got you covered}}. {{Our team|We|Our experts}} "
        "{{specialize in|focus on|are dedicated to}} {keyword}.",

        "{niche} {{is|remains|continues to be}} "
        "{{an important|a crucial|a vital}} topic. "
        "{{Understanding|Learning about|Knowing}} {keyword} "
        "{{can help you|will benefit you|is essential for}} "
        "{{making informed decisions|achieving your goals|getting the best results}}.",
    ]

    body_templates = [
        "{{When it comes to|Regarding|In the world of}} {niche}, "
        "{{there are many|several|numerous}} {{factors|aspects|elements}} "
        "to consider. {keyword} {{plays a key role|is particularly important|"
        "stands out}} in {{this field|this area|this domain}}.",

        "{{Many people|Experts|Professionals}} {{agree that|believe that|recognize that}} "
        "{keyword} {{is essential|is crucial|matters greatly}} "
        "for {{success in|achieving results in|excelling at}} {niche}. "
        "{{Our resources|This guide|Our information}} "
        "{{will help you|can assist you|aims to help you}} navigate these topics.",

        "{{One of the most|A particularly|An especially}} "
        "{{important|significant|notable}} aspects of {niche} is {keyword}. "
        "{{This area|This topic|This subject}} {{deserves|requires|merits}} "
        "{{careful attention|thorough understanding|detailed exploration}}.",

        "{{The landscape of|The field of|The world of}} {niche} "
        "{{is constantly evolving|keeps changing|continues to develop}}. "
        "{{Staying informed about|Keeping up with|Understanding}} {keyword} "
        "{{helps you|allows you to|enables you to}} "
        "{{stay ahead|remain competitive|make better decisions}}.",
    ]

    keyword = random.choice(keywords) if keywords else niche
    paragraphs = []

    intro = random.choice(intro_templates).format(niche=niche, keyword=keyword)
    paragraphs.append(spin_text(intro))

    num_body = random.randint(2, 4)
    used_templates = random.sample(body_templates, min(num_body, len(body_templates)))
    for tmpl in used_templates:
        kw = random.choice(keywords) if keywords else niche
        paragraphs.append(spin_text(tmpl.format(niche=niche, keyword=kw)))

    return paragraphs


def _embed_backlinks(
    paragraphs: list[str],
    backlinks: list[dict],
    keywords: list[str],
) -> list[str]:
    """Embed backlinks into content paragraphs naturally."""
    if not backlinks or not paragraphs:
        return paragraphs

    link_sentences = [
        'For more information, visit <a href="{url}">{anchor}</a>.',
        'You can also find great resources at <a href="{url}">{anchor}</a>.',
        'Learn more about this topic at <a href="{url}">{anchor}</a>.',
        'Check out <a href="{url}">{anchor}</a> for additional insights.',
        'Additional details are available at <a href="{url}">{anchor}</a>.',
    ]

    for backlink in backlinks:
        url = backlink.get("url", "")
        anchor = backlink.get("anchor", random.choice(keywords) if keywords else "click here")
        sentence = random.choice(link_sentences).format(url=url, anchor=anchor)

        # Insert the link sentence at a random position within a paragraph
        insert_idx = random.randint(0, len(paragraphs) - 1)
        paragraphs[insert_idx] += " " + sentence

    return paragraphs
