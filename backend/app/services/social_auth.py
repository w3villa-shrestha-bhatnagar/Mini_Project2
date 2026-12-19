from google.auth.exceptions import GoogleAuthError
from asyncio import to_thread
import logging
import requests
from typing import Dict, Any, Optional
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from app.config import settings

logger = logging.getLogger("auramart.social")

async def verify_google_token(token: str) -> Optional[Dict[str, Any]]:
    client_id = settings.GOOGLE_CLIENT_ID.strip()
    if not token or not client_id or client_id.startswith(("placeholder_", "your_")):
        return None
    try:
        claims = await to_thread(
            id_token.verify_oauth2_token, token, google_requests.Request(), client_id
        )
    except (ValueError, GoogleAuthError):
        return None
    if not claims.get("email") or claims.get("email_verified") is not True or not claims.get("sub"):
        return None
    return {
        "email": claims["email"],
        "name": claims.get("name") or claims["email"].split("@")[0],
        "sub": claims["sub"],
        "picture": claims.get("picture"),
        "provider": "google",
    }


async def verify_facebook_token(token: str) -> Optional[Dict[str, Any]]:
    """
    Verifies a Facebook user access token.
    Extracts verified email, name, picture, and sub ID.
    """
    if not token or not isinstance(token, str):
        return None

    token = token.strip()

    try:
        url = f"https://graph.facebook.com/me?fields=id,name,email,picture.type(large)&access_token={token}"
        resp = requests.get(url, timeout=6)
        if resp.status_code == 200:
            data = resp.json()
            if "error" not in data and data.get("id"):
                email = data.get("email")
                if not email:
                    logger.warning("Facebook account does not have an email address.")
                    return None

                picture_url = None
                if "picture" in data and "data" in data["picture"]:
                    picture_url = data["picture"]["data"].get("url")

                return {
                    "email": email.lower().strip(),
                    "name": data.get("name") or email.split("@")[0].title(),
                    "sub": str(data["id"]),
                    "picture": picture_url,
                    "provider": "facebook"
                }
    except Exception as e:
        logger.error(f"Facebook token verification failed: {e}")

    return None
