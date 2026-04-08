from pydantic import BaseModel

class GrantRequest(BaseModel):
    api_key: str
    funding_priority: str
    researcher_name: str
    researcher_skills: str
    project_title: str
    project_objective: str
    project_method: str
    equipment: int
    personnel: int
    misc: int

class GrantResponse(BaseModel):
    proposal_markdown: str
    proposal_html: str
