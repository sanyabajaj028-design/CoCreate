from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
from sqlalchemy.orm import Session
import json
import datetime
from app.db.database import get_db
from app.services.websocket_manager import manager
from app.models.message import Message
from app.core.security import SECRET_KEY, ALGORITHM
import jwt

router = APIRouter()

# Note: In WebSockets, authentication is often passed via query params because standard WS API doesn't support custom headers easily in browser JS.
async def get_user_from_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload.get("user_id")
    except Exception:
        return None

@router.websocket("/{idea_id}")
async def websocket_idea_room(websocket: WebSocket, idea_id: str, token: str, db: Session = Depends(get_db)):
    user_id = await get_user_from_token(token)
    if not user_id:
        await websocket.close(code=1008) # Policy Violation (Unauthorized)
        return

    # Accept the connection and bind it to the Idea Room
    await manager.connect(websocket, idea_id)
    
    # Broadcast a system notification that someone joined
    join_payload = {
        "event": "notification",
        "idea_id": idea_id,
        "payload": {"text": "A user joined the room."}
    }
    await manager.broadcast_to_room(idea_id, join_payload)

    try:
        while True:
            # Wait for any incoming messages from this client
            data = await websocket.receive_text()
            parsed_data = json.loads(data)
            
            event_type = parsed_data.get("event")
            
            if event_type == "chat_message":
                text_content = parsed_data.get("payload", {}).get("message_text")
                
                # 1. Save to Database for history
                new_msg = Message(
                    idea_id=idea_id,
                    sender_id=user_id,
                    content=text_content
                )
                db.add(new_msg)
                db.commit()
                
                # 2. Broadcast to everyone in the room
                broadcast_payload = {
                    "event": "chat_message",
                    "idea_id": idea_id,
                    "sender_id": user_id,
                    "timestamp": datetime.datetime.utcnow().isoformat(),
                    "payload": {
                        "message_text": text_content
                    }
                }
                await manager.broadcast_to_room(idea_id, broadcast_payload)
                
            elif event_type == "task_update":
                # E.g., someone dragged a card on the Kanban board
                # We save to DB task table here, then broadcast task_update to sync UI for everyone else.
                await manager.broadcast_to_room(idea_id, parsed_data)
                
    except WebSocketDisconnect:
        manager.disconnect(websocket, idea_id)
        leave_payload = {
            "event": "notification",
            "idea_id": idea_id,
            "payload": {"text": "A user left the room."}
        }
        await manager.broadcast_to_room(idea_id, leave_payload)
