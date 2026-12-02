from pydantic import BaseModel


class AnalyticsSummary(BaseModel):
    total_articles: int
    published: int
    drafts: int
    total_views: int
