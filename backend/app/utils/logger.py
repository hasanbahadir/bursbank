import logging
import sys
from datetime import datetime
from typing import Any, Dict
import json

# Logger configuration
def setup_logger(name: str = "bursbank") -> logging.Logger:
    """Setup structured logger for BursBank API"""
    
    logger = logging.getLogger(name)
    logger.setLevel(logging.INFO)
    
    # Prevent duplicate logs
    if logger.handlers:
        return logger
    
    # Console handler
    handler = logging.StreamHandler(sys.stdout)
    handler.setLevel(logging.INFO)
    
    # JSON formatter for structured logging
    class JSONFormatter(logging.Formatter):
        def format(self, record):
            log_obj = {
                "timestamp": datetime.utcnow().isoformat(),
                "level": record.levelname,
                "logger": record.name,
                "message": record.getMessage(),
                "module": record.module,
                "function": record.funcName,
                "line": record.lineno
            }
            
            # Add extra fields if present
            if hasattr(record, 'extra'):
                log_obj.update(record.extra)
            
            # Add exception info if present
            if record.exc_info:
                log_obj["exception"] = self.formatException(record.exc_info)
            
            return json.dumps(log_obj, ensure_ascii=False)
    
    handler.setFormatter(JSONFormatter())
    logger.addHandler(handler)
    
    return logger

# Global logger instance
logger = setup_logger()

def log_api_request(endpoint: str, method: str, data: Dict[Any, Any] = None):
    """Log API request"""
    logger.info(
        f"API Request: {method} {endpoint}",
        extra={
            "event_type": "api_request",
            "endpoint": endpoint,
            "method": method,
            "request_data": data
        }
    )

def log_api_response(endpoint: str, status_code: int, response_data: Dict[Any, Any] = None):
    """Log API response"""
    logger.info(
        f"API Response: {endpoint} - {status_code}",
        extra={
            "event_type": "api_response",
            "endpoint": endpoint,
            "status_code": status_code,
            "response_data": response_data
        }
    )

def log_wallet_api_call(endpoint: str, method: str, status_code: int, response_time: float):
    """Log Wallet API calls"""
    logger.info(
        f"Wallet API Call: {method} {endpoint}",
        extra={
            "event_type": "wallet_api_call",
            "endpoint": endpoint,
            "method": method,
            "status_code": status_code,
            "response_time_ms": response_time * 1000
        }
    )

def log_error(error: Exception, context: Dict[str, Any] = None):
    """Log errors with context"""
    logger.error(
        f"Error: {str(error)}",
        extra={
            "event_type": "error",
            "error_type": type(error).__name__,
            "error_message": str(error),
            "context": context or {}
        },
        exc_info=True
    )

def log_transaction(transaction_type: str, wallet_number: str, amount: float, transaction_id: str):
    """Log financial transactions"""
    logger.info(
        f"Transaction: {transaction_type}",
        extra={
            "event_type": "transaction",
            "transaction_type": transaction_type,
            "wallet_number": wallet_number,
            "amount": amount,
            "transaction_id": transaction_id
        }
    )