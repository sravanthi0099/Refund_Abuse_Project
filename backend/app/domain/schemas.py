from pydantic import BaseModel, Field
from typing import Literal


class RefundRequest(BaseModel):
    """
    Domain-level input contract for refund abuse prediction.
    Must match feature schema used during model training.
    """

    total_orders: int = Field(..., ge=0)
    refund_count: int = Field(..., ge=0)
    refund_rate: float = Field(..., ge=0.0, le=1.0)

    refund_time_gap: int = Field(..., ge=0)
    refunds_last_30_days: int = Field(..., ge=0)
    account_age_days: int = Field(..., ge=1)

    delivery_delay_days: int = Field(..., ge=0)
    order_value: float = Field(..., gt=0)
    refund_amount_ratio: float = Field(..., ge=0.0, le=1.0)

    sentiment_score: float = Field(..., ge=-1.0, le=1.0)

    repeated_reason_flag: Literal[0, 1]
    prior_fraud_flag: Literal[0, 1]
    high_risk_return_reason_flag: Literal[0, 1]
