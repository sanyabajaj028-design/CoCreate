from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models import collaboration as collab_model
from app.models import idea as idea_model
from app.schemas import collaboration_schema
from app.api.ideas import get_current_user_id

router = APIRouter()

@router.post("/{idea_id}/apply", response_model=collaboration_schema.CollaborationOut, status_code=status.HTTP_201_CREATED)
def apply_for_collaboration(idea_id: str, request: collaboration_schema.CollaborationApply, db: Session = Depends(get_db), current_user_id: str = Depends(get_current_user_id)):
    # Check if idea exists
    idea = db.query(idea_model.Idea).filter(idea_model.Idea.id == idea_id).first()
    if not idea:
        raise HTTPException(status_code=404, detail="Idea not found")
    
    # Check if user already applied
    existing_request = db.query(collab_model.CollaborationRequest).filter(
        collab_model.CollaborationRequest.idea_id == idea_id,
        collab_model.CollaborationRequest.user_id == current_user_id
    ).first()
    
    if existing_request:
        raise HTTPException(status_code=400, detail="You have already applied for this idea")
    
    new_request = collab_model.CollaborationRequest(
        idea_id=idea_id,
        user_id=current_user_id,
        role_applied_for=request.role_applied_for,
        pitch_message=request.pitch_message
    )
    db.add(new_request)
    db.commit()
    db.refresh(new_request)
    return new_request
