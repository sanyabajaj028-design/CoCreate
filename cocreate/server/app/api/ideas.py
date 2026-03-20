from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.models import idea as idea_model
from app.schemas import idea_schema
from app.core.security import SECRET_KEY, ALGORITHM, oauth2_scheme
import jwt

router = APIRouter()

def get_current_user_id(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("user_id")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid auth token")
        return user_id
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid auth token")

@router.post("/", response_model=idea_schema.IdeaOut, status_code=status.HTTP_201_CREATED)
def post_idea(idea: idea_schema.IdeaCreate, db: Session = Depends(get_db), current_user_id: str = Depends(get_current_user_id)):
    roles_str = ",".join(idea.roles_needed)

    new_idea = idea_model.Idea(
        creator_id=current_user_id,
        title=idea.title,
        problem_statement=idea.problem_statement,
        solution_concept=idea.solution_concept,
        roles_needed=roles_str
    )
    db.add(new_idea)
    db.commit()
    db.refresh(new_idea)
    return new_idea

@router.get("/", response_model=List[idea_schema.IdeaOut])
def get_ideas(db: Session = Depends(get_db), current_user_id: str = Depends(get_current_user_id)):
    return db.query(idea_model.Idea).all()
