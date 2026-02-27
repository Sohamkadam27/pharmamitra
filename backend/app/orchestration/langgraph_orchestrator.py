
from app.agents.conversation_agent import conversation_agent
from app.agents.safety_agent import safety_agent

def run_chat(message: str):
    safety = safety_agent(message)
    if not safety["allowed"]:
        return safety["reason"]
    return conversation_agent(message)
