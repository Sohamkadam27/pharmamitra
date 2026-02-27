
def safety_agent(message: str):
    restricted = ["morphine"]
    for word in restricted:
        if word in message.lower():
            return {"allowed": False, "reason": "Prescription required."}
    return {"allowed": True}
