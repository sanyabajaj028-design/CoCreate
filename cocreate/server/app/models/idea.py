import uuid
import datetime
from sqlalchemy import Column, String, Text, ForeignKey, TIMESTAMP
from sqlalchemy.orm import relationship
from app.db.database import Base

class Idea(Base):
    __tablename__ = "ideas"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    creator_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    problem_statement = Column(Text, nullable=False)
    solution_concept = Column(Text, nullable=False)
    roles_needed = Column(String, nullable=False)  # Stored as comma-separated string for simplicity
    status = Column(String, default="Open")
    created_at = Column(TIMESTAMP, default=datetime.datetime.utcnow)

    # Relationships
    creator = relationship("User")
