from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class MessageCreate(BaseModel):
    content: str
    idea_id: str

class MessageOut(BaseModel):
    id: str
    idea_id: str
    sender_id: str
    content: str
    sent_at: datetime

    class Config:
        from_attributes = True
