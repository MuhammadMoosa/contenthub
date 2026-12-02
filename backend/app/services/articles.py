from sqlalchemy.orm import Session

from app.models.article import Article, ArticleStatus
from app.schemas.article import ArticleCreate, ArticleUpdate


def list_articles(
    db: Session,
    author_id: int,
    status: ArticleStatus | None = None,
) -> list[Article]:
    query = db.query(Article).filter(Article.author_id == author_id)
    if status is not None:
        query = query.filter(Article.status == status)
    return query.order_by(Article.updated_at.desc()).all()


def get_article(db: Session, article_id: int, author_id: int) -> Article | None:
    return (
        db.query(Article)
        .filter(Article.id == article_id, Article.author_id == author_id)
        .first()
    )


def create_article(db: Session, author_id: int, payload: ArticleCreate) -> Article:
    article = Article(
        title=payload.title,
        content=payload.content,
        status=payload.status,
        author_id=author_id,
    )
    db.add(article)
    db.commit()
    db.refresh(article)
    return article


def update_article(db: Session, article: Article, payload: ArticleUpdate) -> Article:
    data = payload.model_dump(exclude_unset=True)
    for key, value in data.items():
        setattr(article, key, value)
    db.add(article)
    db.commit()
    db.refresh(article)
    return article


def delete_article(db: Session, article: Article) -> None:
    db.delete(article)
    db.commit()
