from typing import Optional, Dict, Any
import httpx
import os
from datetime import datetime, timedelta
import asyncio
from dotenv import load_dotenv

load_dotenv()

class WalletAPIClient:
    """Wallet API client for BursBank system"""
    
    def __init__(self):
        self.base_url = os.getenv("WALLET_API_BASE_URL", "https://idsuat.walletgate.io")
        self.client_id = os.getenv("WALLET_CLIENT_ID")
        self.client_secret = os.getenv("WALLET_CLIENT_SECRET")
        self.scope = os.getenv("WALLET_SCOPE", "sts_api")
        
        # Token cache
        self._access_token: Optional[str] = None
        self._token_expires_at: Optional[datetime] = None
        
        if not self.client_id or not self.client_secret:
            raise ValueError("Wallet API credentials not configured")
    
    async def _get_access_token(self) -> str:
        """Get or refresh access token"""
        if self._access_token and self._token_expires_at:
            if datetime.utcnow() < self._token_expires_at - timedelta(minutes=5):
                return self._access_token
        
        # Request new token
        token_url = f"{self.base_url}/connect/token"
        
        data = {
            "grant_type": "client_credentials",
            "scope": self.scope,
            "client_id": self.client_id,
            "client_secret": self.client_secret
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.post(
                token_url,
                data=data,
                headers={"Content-Type": "application/x-www-form-urlencoded"}
            )
            
            if response.status_code != 200:
                raise Exception(f"Token request failed: {response.text}")
            
            token_data = response.json()
            self._access_token = token_data["access_token"]
            expires_in = token_data.get("expires_in", 3600)
            self._token_expires_at = datetime.utcnow() + timedelta(seconds=expires_in)
            
            return self._access_token
    
    async def _make_request(self, method: str, endpoint: str, data: Optional[Dict] = None) -> Dict[Any, Any]:
        """Make authenticated request to Wallet API"""
        token = await self._get_access_token()
        
        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json"
        }
        
        url = f"{self.base_url}{endpoint}"
        
        async with httpx.AsyncClient() as client:
            if method.upper() == "GET":
                response = await client.get(url, headers=headers, params=data)
            else:
                response = await client.request(method, url, headers=headers, json=data)
            
            if response.status_code not in [200, 201]:
                raise Exception(f"API request failed: {response.status_code} - {response.text}")
            
            return response.json()

# Global instance
wallet_api = WalletAPIClient()