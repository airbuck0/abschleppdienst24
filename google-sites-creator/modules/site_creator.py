"""
Google Sites Creation Module.

Creates new Google Sites via the Google Sites API and adds pages with content.
"""

import logging
import time
import json
from urllib.parse import quote

import requests
from googleapiclient.errors import HttpError


logger = logging.getLogger(__name__)


class SiteCreator:
    """Handles creation of Google Sites and their pages."""

    SITES_API_BASE = "https://sites.google.com/d"

    def __init__(self, creds, drive_service, delay_between_pages: int = 3):
        self.creds = creds
        self.drive = drive_service
        self.delay_between_pages = delay_between_pages
        self.created_sites = []

    def create_site(self, title: str) -> dict:
        """Create a new Google Site.

        Uses the Google Drive API to create a new Google Site file.
        The MIME type for new Google Sites is 'application/vnd.google-apps.site'.
        """
        logger.info(f"Creating site: {title}")

        file_metadata = {
            "name": title,
            "mimeType": "application/vnd.google-apps.site",
        }

        try:
            site = self.drive.files().create(
                body=file_metadata,
                fields="id, name, webViewLink",
            ).execute()

            site_info = {
                "id": site.get("id"),
                "name": site.get("name"),
                "url": site.get("webViewLink", ""),
            }

            logger.info(f"Site created: {site_info['name']} -> {site_info['url']}")
            self.created_sites.append(site_info)
            return site_info

        except HttpError as e:
            logger.error(f"Failed to create site '{title}': {e}")
            raise

    def add_page_to_site(self, site_id: str, page_title: str, page_body: str) -> dict:
        """Add a page with content to an existing Google Site.

        Uses the Google Sites API to insert a new page.
        """
        logger.info(f"Adding page '{page_title}' to site {site_id}")

        url = (
            f"https://sites.googleapis.com/v1/sites/{site_id}/pages"
        )
        headers = {
            "Authorization": f"Bearer {self.creds.token}",
            "Content-Type": "application/json",
        }
        payload = {
            "title": page_title,
            "body": {
                "content": page_body,
            },
        }

        try:
            response = requests.post(url, headers=headers, json=payload, timeout=30)

            if response.status_code == 200:
                page_data = response.json()
                logger.info(f"Page '{page_title}' added successfully")
                return page_data
            else:
                # Fallback: use Drive API to create a Google Doc linked to the site
                logger.warning(
                    f"Sites API returned {response.status_code}, "
                    f"using Drive API fallback for page creation"
                )
                return self._create_page_via_drive(site_id, page_title, page_body)

        except requests.exceptions.RequestException as e:
            logger.warning(f"Sites API request failed: {e}, using Drive API fallback")
            return self._create_page_via_drive(site_id, page_title, page_body)

    def _create_page_via_drive(
        self, site_id: str, page_title: str, page_body: str
    ) -> dict:
        """Fallback: Create a page-like document via Drive API."""
        file_metadata = {
            "name": page_title,
            "mimeType": "application/vnd.google-apps.document",
            "parents": [site_id],
        }

        try:
            page = self.drive.files().create(
                body=file_metadata,
                fields="id, name, webViewLink",
            ).execute()

            page_info = {
                "id": page.get("id"),
                "name": page.get("name"),
                "url": page.get("webViewLink", ""),
            }
            logger.info(f"Page created via Drive: {page_info['name']}")
            return page_info

        except HttpError as e:
            logger.error(f"Failed to create page '{page_title}': {e}")
            raise

    def make_site_public(self, site_id: str) -> bool:
        """Make a site publicly accessible (important for backlink value)."""
        logger.info(f"Making site {site_id} public")

        permission = {
            "type": "anyone",
            "role": "reader",
        }

        try:
            self.drive.permissions().create(
                fileId=site_id,
                body=permission,
                fields="id",
            ).execute()
            logger.info(f"Site {site_id} is now public")
            return True
        except HttpError as e:
            logger.error(f"Failed to make site {site_id} public: {e}")
            return False

    def get_site_url(self, site_id: str) -> str:
        """Get the public URL for a site."""
        try:
            file = self.drive.files().get(
                fileId=site_id, fields="webViewLink"
            ).execute()
            return file.get("webViewLink", "")
        except HttpError as e:
            logger.error(f"Failed to get URL for site {site_id}: {e}")
            return ""
