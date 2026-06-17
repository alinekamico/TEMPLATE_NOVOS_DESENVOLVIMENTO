from sqlalchemy.orm import Session
from app.models.audit_log import AuditLog
from typing import Optional


def log_action(
    db: Session,
    action: str,
    resource: str = None,
    detail: str = None,
    user_id: int = None,
    user_email: str = None,
    ip_address: str = None,
):
    entry = AuditLog(
        user_id=user_id,
        user_email=user_email,
        action=action,
        resource=resource,
        detail=detail,
        ip_address=ip_address,
    )
    db.add(entry)
    db.commit()
