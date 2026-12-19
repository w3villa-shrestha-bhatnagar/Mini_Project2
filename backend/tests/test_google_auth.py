from unittest import IsolatedAsyncioTestCase
from unittest.mock import patch

from fastapi import HTTPException

from app.routes.auth import social_login
from app.schemas import SocialLogin
from app.services.social_auth import verify_google_token, settings


@patch.object(settings, "GOOGLE_CLIENT_ID", "test.apps.googleusercontent.com")
class GoogleAuthTests(IsolatedAsyncioTestCase):
    @patch("app.services.social_auth.id_token.verify_oauth2_token")
    async def test_verified_identity(self, verify):
        verify.return_value = {"sub": "123", "email": "test@example.com", "email_verified": True}
        identity = await verify_google_token("credential")
        self.assertEqual(identity["sub"], "123")
        self.assertEqual(verify.call_args.args[2], settings.GOOGLE_CLIENT_ID)
        verify.return_value["email_verified"] = False
        self.assertIsNone(await verify_google_token("credential"))

    @patch("app.services.social_auth.id_token.verify_oauth2_token", side_effect=ValueError)
    async def test_invalid_token_with_supplied_email(self, verify):
        payload = SocialLogin(provider="google", token="mock_google___test@example.com",
                              email="test@example.com")
        with self.assertRaises(HTTPException) as error:
            await social_login(payload)
        self.assertEqual(error.exception.status_code, 401)
