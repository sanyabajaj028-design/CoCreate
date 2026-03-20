from fastapi import WebSocket
from typing import Dict, List
import json

class ConnectionManager:
    def __init__(self):
        # Dictionary mapping an Idea Room ID to a list of active WebSocket connections
        self.active_connections: Dict[str, List[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, idea_id: str):
        await websocket.accept()
        if idea_id not in self.active_connections:
            self.active_connections[idea_id] = []
        self.active_connections[idea_id].append(websocket)

    def disconnect(self, websocket: WebSocket, idea_id: str):
        if idea_id in self.active_connections:
            self.active_connections[idea_id].remove(websocket)
            if not self.active_connections[idea_id]:
                del self.active_connections[idea_id]

    async def broadcast_to_room(self, idea_id: str, message_payload: dict):
        """
        Send a JSON string to all clients connected to an Idea Room
        """
        if idea_id in self.active_connections:
            json_message = json.dumps(message_payload)
            for connection in self.active_connections[idea_id]:
                await connection.send_text(json_message)

manager = ConnectionManager()
