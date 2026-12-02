from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.article import Article, ArticleStatus
from app.schemas.analytics import AnalyticsSummary


def get_summary(db: Session, author_id: int) -> AnalyticsSummary:
    base = db.query(Article).filter(Article.author_id == author_id)

    total_articles = base.count()
    published = base.filter(Article.status == ArticleStatus.published).count()
    drafts = base.filter(Article.status == ArticleStatus.draft).count()
    total_views = (
        db.query(func.coalesce(func.sum(Article.view_count), 0))
        .filter(Article.author_id == author_id)
        .scalar()
    )

    return AnalyticsSummary(
        total_articles=total_articles,
        published=published,
        drafts=drafts,
        total_views=int(total_views or 0),
    )
