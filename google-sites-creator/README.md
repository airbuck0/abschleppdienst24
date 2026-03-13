# Google Sites Creator - Tiered Backlink Builder

A Python tool to mass-create Google Sites organized in a tiered pyramid structure for backlink building.

## Architecture

```
Tier 3 (Support Sites) ──→ Tier 2 (Buffer Sites) ──→ Tier 1 (Money Sites)
    15 sites                    5 sites                   1 site
    3 links each                2 links each              Target
```

- **Tier 1 (Money Sites):** Your primary target sites that receive link juice
- **Tier 2 (Buffer Sites):** Intermediate sites that link to Tier 1, acting as a buffer
- **Tier 3 (Support Sites):** High-volume sites that link to Tier 2, building authority

## Features

- Mass creation of Google Sites via the Google API
- Configurable tiered structure (Tier 1/2/3)
- Auto-generated unique content with spintax variation
- Natural backlink embedding in page content
- Rate limiting with configurable delays
- Resume support (picks up where it left off if interrupted)
- Dry-run mode to preview the plan before executing
- Rich CLI output with progress tracking
- Detailed JSON reports of all created sites and links

## Prerequisites

1. **Python 3.10+**
2. **Google Cloud Project** with the following APIs enabled:
   - Google Drive API
   - Google Sites API
3. **OAuth 2.0 Credentials** (Desktop application type)

## Setup

### 1. Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable the **Google Drive API**:
   - Navigate to APIs & Services → Library
   - Search for "Google Drive API" and enable it
4. Create OAuth 2.0 credentials:
   - Go to APIs & Services → Credentials
   - Click "Create Credentials" → "OAuth client ID"
   - Select "Desktop application"
   - Download the JSON file and save it as `credentials.json` in the project root

### 2. Install Dependencies

```bash
cd google-sites-creator
pip install -r requirements.txt
```

### 3. Configure

```bash
cp config/config.example.yaml config/config.yaml
```

Edit `config/config.yaml` with your settings:

```yaml
google:
  credentials_file: "credentials.json"

tiers:
  tier_1:
    count: 1          # Number of money sites
  tier_2:
    count: 5          # Number of buffer sites
    links_per_site_to_upper_tier: 2
  tier_3:
    count: 15         # Number of support sites
    links_per_site_to_upper_tier: 3

content:
  niche: "your niche here"
  pages_per_site: 3
  keywords:
    - "keyword 1"
    - "keyword 2"
```

## Usage

### Preview the plan (dry run)

```bash
python main.py --config config/config.yaml --dry-run
```

### Create all tiers

```bash
python main.py --config config/config.yaml
```

### Create a specific tier only

```bash
python main.py --config config/config.yaml --tier 2
```

### Example Output

```
╭─────────────────────────────────────────────────╮
│ Google Sites Creator - Tiered Backlink Builder   │
╰─────────────────────────────────────────────────╯

         Planned Structure
┏━━━━━━━━┳━━━━━━━┳━━━━━━━━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━┓
┃ Tier   ┃ Count ┃ Role          ┃ Links To┃ Links/Site┃
┡━━━━━━━━╇━━━━━━━╇━━━━━━━━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━┩
│ Tier 1 │     1 │ Money Sites   │ -       │         - │
│ Tier 2 │     5 │ Buffer Sites  │ Tier 1  │         2 │
│ Tier 3 │    15 │ Support Sites │ Tier 2  │         3 │
└────────┴───────┴───────────────┴─────────┴───────────┘

Total sites: 21
Total pages: 63
```

## Resume Support

If the process is interrupted, simply re-run the same command. The tool saves progress to `creation_state.json` and will skip already-created sites.

## File Structure

```
google-sites-creator/
├── main.py                    # CLI entry point
├── requirements.txt           # Python dependencies
├── .gitignore
├── config/
│   ├── config.example.yaml    # Example configuration
│   └── config.yaml            # Your configuration (git-ignored)
├── modules/
│   ├── __init__.py
│   ├── auth.py                # Google API authentication
│   ├── content.py             # Content generation with spintax
│   ├── site_creator.py        # Google Sites creation via API
│   └── tier_manager.py        # Tiered structure orchestration
└── templates/                 # Custom content templates (optional)
```

## Rate Limits

Google APIs have usage quotas. The default timing settings are conservative:
- 10 seconds between site creations
- 3 seconds between page creations
- 30 seconds between tiers

Adjust these in your `config.yaml` under the `timing` section.

## Notes

- Sites are automatically made public for backlink value
- Content uses spintax to generate unique variations per site
- The tool creates New Google Sites (not Classic Google Sites)
- All created site URLs and link relationships are saved in `creation_report.json`
