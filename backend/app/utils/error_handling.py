from typing import Dict, Any, Optional
from functools import wraps
import asyncio
import time
from app.utils.logger import logger, log_error

class RetryConfig:
    """Retry configuration for API calls"""
    def __init__(self, max_attempts: int = 3, delay: float = 1.0, backoff_factor: float = 2.0):
        self.max_attempts = max_attempts
        self.delay = delay
        self.backoff_factor = backoff_factor

def retry_on_failure(config: RetryConfig = None):
    """Decorator for retrying failed operations"""
    if config is None:
        config = RetryConfig()
    
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            last_exception = None
            delay = config.delay
            
            for attempt in range(config.max_attempts):
                try:
                    return await func(*args, **kwargs)
                except Exception as e:
                    last_exception = e
                    
                    if attempt == config.max_attempts - 1:
                        # Last attempt failed
                        log_error(e, {
                            "function": func.__name__,
                            "attempt": attempt + 1,
                            "max_attempts": config.max_attempts
                        })
                        raise e
                    
                    logger.warning(
                        f"Attempt {attempt + 1} failed for {func.__name__}, retrying in {delay}s",
                        extra={
                            "function": func.__name__,
                            "attempt": attempt + 1,
                            "error": str(e),
                            "retry_delay": delay
                        }
                    )
                    
                    await asyncio.sleep(delay)
                    delay *= config.backoff_factor
            
            # This should never be reached, but just in case
            raise last_exception
        
        return wrapper
    return decorator

class APIException(Exception):
    """Custom API exception with status code"""
    def __init__(self, message: str, status_code: int = 500, details: Dict[str, Any] = None):
        self.message = message
        self.status_code = status_code
        self.details = details or {}
        super().__init__(message)

class WalletAPIException(APIException):
    """Exception specific to Wallet API operations"""
    pass

class ValidationException(APIException):
    """Exception for validation errors"""
    def __init__(self, message: str, field: str = None):
        super().__init__(message, 400)
        self.field = field

def handle_wallet_api_error(response_data: Dict[str, Any]) -> None:
    """Handle Wallet API error responses"""
    if response_data.get("status") != 0:
        error_message = response_data.get("message", "Unknown Wallet API error")
        error_code = response_data.get("code", "UNKNOWN")
        
        raise WalletAPIException(
            message=f"Wallet API Error: {error_message}",
            status_code=400,
            details={
                "wallet_api_code": error_code,
                "wallet_api_message": error_message
            }
        )

def measure_time(func):
    """Decorator to measure function execution time"""
    @wraps(func)
    async def wrapper(*args, **kwargs):
        start_time = time.time()
        try:
            result = await func(*args, **kwargs)
            execution_time = time.time() - start_time
            
            logger.info(
                f"Function {func.__name__} executed successfully",
                extra={
                    "function": func.__name__,
                    "execution_time_ms": execution_time * 1000,
                    "status": "success"
                }
            )
            return result
        except Exception as e:
            execution_time = time.time() - start_time
            logger.error(
                f"Function {func.__name__} failed",
                extra={
                    "function": func.__name__,
                    "execution_time_ms": execution_time * 1000,
                    "status": "error",
                    "error": str(e)
                }
            )
            raise
    
    return wrapper