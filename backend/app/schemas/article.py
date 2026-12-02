from datetime import datetime

from pydantic import BaseModel, Field

from app.models.article import ArticleStatus


class ArticleCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    content: str = ""
    status: ArticleStatus = ArticleStatus.draft


class ArticleUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    content: str | None = None
    status: ArticleStatus | None = None


class ArticleResponse(BaseModel):
    id: int
    title: str
    content: str
    status: ArticleStatus
    author_id: int
    view_count: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
