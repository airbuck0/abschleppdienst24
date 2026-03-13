"""
Google API Authentication Module.

Handles OAuth 2.0 authentication flow for Google Sites API access.
"""

import os
import pickle
from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build


TOKEN_FILE = "token.pickle"


def authenticate(credentials_file: str, scopes: list[str]) -> Credentials:
    """Authenticate with Google API using OAuth 2.0.

    On first run, opens a browser for authorization.
    Subsequent runs use the cached token.
    """
    creds = None

    if os.path.exists(TOKEN_FILE):
        with open(TOKEN_FILE, "rb") as token:
            creds = pickle.load(token)

    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            if not os.path.exists(credentials_file):
                raise FileNotFoundError(
                    f"Credentials file not found: {credentials_file}\n"
                    "Download it from https://console.cloud.google.com/apis/credentials"
                )
            flow = InstalledAppFlow.from_client_secrets_file(credentials_file, scopes)
            creds = flow.run_local_server(port=0)

        with open(TOKEN_FILE, "wb") as token:
            pickle.dump(creds, token)

    return creds


def get_sites_service(credentials_file: str, scopes: list[str]):
    """Build and return a Google Sites API service instance."""
    creds = authenticate(credentials_file, scopes)
    # Google Sites uses the newer Sites API
    # For classic Google Sites, we use the gdata-based approach
    # For new Google Sites, we work via Google Drive API
    service = build("drive", "v3", credentials=creds)
    return service, creds
