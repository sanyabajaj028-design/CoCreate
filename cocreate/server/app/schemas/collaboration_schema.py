from pydantic import BaseModel

class CollaborationApply(BaseModel):
    role_applied_for: str
    pitch_message: str

class CollaborationOut(BaseModel):
    id: str
    idea_id: str
    user_id: str
    role_applied_for: str
    pitch_message: str
    status: str

    class Config:
        from_attributes = True
