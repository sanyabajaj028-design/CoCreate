from pydantic import BaseModel
from typing import List

class IdeaCreate(BaseModel):
    title: str
    problem_statement: str
    solution_concept: str
    roles_needed: List[str]

class IdeaOut(BaseModel):
    id: str
    creator_id: str
    title: str
    problem_statement: str
    solution_concept: str
    roles_needed: str
    status: str

    class Config:
        from_attributes = True
