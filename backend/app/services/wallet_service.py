from typing import Dict, Any, Optional
from app.services.wallet_client import wallet_api
from app.utils.error_handling import (
    retry_on_failure, 
    RetryConfig, 
    measure_time, 
    WalletAPIException,
    handle_wallet_api_error
)
from app.utils.logger import logger, log_transaction, log_error
import uuid

class WalletService:
    """Business logic for Wallet operations"""
    
    @retry_on_failure(RetryConfig(max_attempts=3, delay=1.0))
    @measure_time
    async def create_student_wallet(self, name: str, currency_code: str = "TRY", tenant_id: int = 0) -> str:
        """Create wallet for student"""
        try:
            data = {
                "name": name,
                "currency_code": currency_code,
                "tenant_id": tenant_id
            }
            
            logger.info(f"Creating wallet for student: {name}")
            
            response = await wallet_api._make_request(
                "POST", 
                "/v1/Wallet/CreateWalletForBusinessAccount", 
                data
            )
            
            handle_wallet_api_error(response)
            
            wallet_number = response.get("payload")
            logger.info(f"Wallet created successfully: {wallet_number}")
            
            return wallet_number
            
        except Exception as e:
            log_error(e, {"operation": "create_wallet", "student_name": name})
            raise WalletAPIException(f"Wallet creation failed: {str(e)}")
    
    @retry_on_failure(RetryConfig(max_attempts=2, delay=0.5))
    @measure_time
    async def get_wallet_info(self, wallet_number: str) -> Dict[Any, Any]:
        """Get wallet information"""
        try:
            data = {"wallet_number": wallet_number}
            
            response = await wallet_api._make_request(
                "POST",
                "/v1/Wallet/Info",
                data
            )
            
            handle_wallet_api_error(response)
            return response.get("payload")
            
        except Exception as e:
            log_error(e, {"operation": "get_wallet_info", "wallet_number": wallet_number})
            raise WalletAPIException(f"Failed to get wallet info: {str(e)}")
    
    @measure_time
    async def get_wallet_balance(self, wallet_number: str) -> Dict[str, float]:
        """Get wallet balance information"""
        try:
            wallet_info = await self.get_wallet_info(wallet_number)
            
            if not wallet_info:
                raise WalletAPIException("Wallet not found")
            
            wallet_data = wallet_info.get("wallet_info", {})
            
            balance_info = {
                "total_balance": float(wallet_data.get("total_balance", 0)),
                "available_cash": float(wallet_data.get("cash_balance", {}).get("available", 0)),
                "unavailable_cash": float(wallet_data.get("cash_balance", {}).get("unavailable", 0)),
                "currency_code": wallet_data.get("currency_code", "TRY")
            }
            
            logger.info(f"Balance retrieved for wallet {wallet_number}: {balance_info['total_balance']}")
            return balance_info
            
        except Exception as e:
            log_error(e, {"operation": "get_balance", "wallet_number": wallet_number})
            raise
    
    @retry_on_failure(RetryConfig(max_attempts=3, delay=2.0))
    @measure_time
    async def transfer_scholarship(
        self, 
        from_wallet: str, 
        to_wallet: str, 
        amount: float, 
        description: str = "Burs ödemesi"
    ) -> str:
        """Transfer scholarship from municipality to student"""
        ext_transaction_id = str(uuid.uuid4())
        
        try:
            data = {
                "from_wallet_number": from_wallet,
                "to_wallet_number": to_wallet,
                "amount": amount,
                "currency_code": "TRY",
                "ext_transaction_id": ext_transaction_id,
                "description": description
            }
            
            logger.info(f"Initiating scholarship transfer: {amount} TRY from {from_wallet} to {to_wallet}")
            
            response = await wallet_api._make_request(
                "POST",
                "/v1/Transaction/BusinessToPersonalTransfer",
                data
            )
            
            handle_wallet_api_error(response)
            
            log_transaction("scholarship_transfer", to_wallet, amount, ext_transaction_id)
            
            return ext_transaction_id
            
        except Exception as e:
            log_error(e, {
                "operation": "transfer_scholarship",
                "from_wallet": from_wallet,
                "to_wallet": to_wallet,
                "amount": amount,
                "transaction_id": ext_transaction_id
            })
            raise WalletAPIException(f"Scholarship transfer failed: {str(e)}")
    
    @retry_on_failure(RetryConfig(max_attempts=3, delay=2.0))
    @measure_time
    async def withdraw_to_bank(
        self, 
        wallet_number: str, 
        iban: str, 
        amount: float, 
        account_holder_name: str
    ) -> str:
        """Withdraw money to bank account"""
        ext_transaction_id = str(uuid.uuid4())
        
        try:
            data = {
                "wallet_number": wallet_number,
                "iban": iban,
                "amount": amount,
                "currency_code": "TRY",
                "ext_transaction_id": ext_transaction_id,
                "account_holder_name": account_holder_name
            }
            
            logger.info(f"Initiating bank withdrawal: {amount} TRY from {wallet_number} to {iban}")
            
            response = await wallet_api._make_request(
                "POST",
                "/v1/Transaction/WithdrawalToBankInstant",
                data
            )
            
            handle_wallet_api_error(response)
            
            log_transaction("bank_withdrawal", wallet_number, amount, ext_transaction_id)
            
            return ext_transaction_id
            
        except Exception as e:
            log_error(e, {
                "operation": "withdraw_to_bank",
                "wallet_number": wallet_number,
                "iban": iban,
                "amount": amount,
                "transaction_id": ext_transaction_id
            })
            raise WalletAPIException(f"Bank withdrawal failed: {str(e)}")
    
    @retry_on_failure(RetryConfig(max_attempts=2, delay=1.0))
    @measure_time
    async def get_transaction_history(
        self, 
        wallet_number: str, 
        page: int = 1, 
        page_size: int = 20
    ) -> Dict[Any, Any]:
        """Get transaction history for wallet"""
        try:
            data = {
                "wallet_number": wallet_number,
                "page": page,
                "page_size": page_size
            }
            
            response = await wallet_api._make_request(
                "POST",
                "/v1/TransactionData/SummaryRecordByFilter",
                data
            )
            
            handle_wallet_api_error(response)
            return response.get("payload", {})
            
        except Exception as e:
            log_error(e, {
                "operation": "get_transaction_history",
                "wallet_number": wallet_number,
                "page": page
            })
            raise WalletAPIException(f"Failed to get transaction history: {str(e)}")
    
    @retry_on_failure(RetryConfig(max_attempts=2, delay=1.0))
    @measure_time
    async def get_transaction_receipt(self, transaction_id: str) -> Dict[Any, Any]:
        """Get transaction receipt/dekont"""
        try:
            data = {"transaction_id": transaction_id}
            
            response = await wallet_api._make_request(
                "POST",
                "/v1/TransactionData/TransactionReceipt",
                data
            )
            
            handle_wallet_api_error(response)
            return response.get("payload", {})
            
        except Exception as e:
            log_error(e, {
                "operation": "get_transaction_receipt",
                "transaction_id": transaction_id
            })
            raise WalletAPIException(f"Failed to get transaction receipt: {str(e)}")

# Global service instance
wallet_service = WalletService()