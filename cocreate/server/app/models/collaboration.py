import uuid
import datetime
from sqlalchemy import Column, String, Text, ForeignKey, TIMESTAMP, UniqueConstraint
from app.db.database import Base

class CollaborationRequest(Base):
    __tablename__ = "collaboration_requests"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    idea_id = Column(String, ForeignKey("ideas.id", ondelete="CASCADE"), nullable=False)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    role_applied_for = Column(String, nullable=False)
    pitch_message = Column(Text, nullable=True)
    status = Column(String, default="Pending")
    created_at = Column(TIMESTAMP, default=datetime.datetime.utcnow)

    __table_args__ = (UniqueConstraint('idea_id', 'user_id', name='_idea_user_uc'),)
