import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoaderAndError from "../LoaderAndError";
import "../components/ArticlesPage.css";
type Article = {
  slug: string;
  title: string;
  description: string;
};

type ArticlesResponse = {
  articles: Article[];
  articlesCount: number;
};

const ARTICLES_PER_PAGE = 10;

async function fetchArticles(
  limit: number,
  offset: number,
): Promise<ArticlesResponse> {
  const response = await fetch(
    `https://realworld.habsida.net/api/articles?limit=${limit}&offset=${offset}`,
  );

  if (!response.ok) {
    throw new Error("Ошибка загрузки статей");
  }

  return response.json();
}

function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [articlesCount, setArticlesCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const offset = (page - 1) * ARTICLES_PER_PAGE;
  const totalPages = Math.ceil(
    articlesCount / ARTICLES_PER_PAGE,
  );

  const handlePageChange = (newPage: number) => {
    setLoading(true);
    setError(null);
    setPage(newPage);
  };

  useEffect(() => {
    fetchArticles(ARTICLES_PER_PAGE, offset)
      .then((data) => {
        setArticles(data.articles);
        setArticlesCount(data.articlesCount);
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [offset]);

  return (
    <LoaderAndError loading={loading} error={error}>
      <main className="articles-container">
        <div className="articles-heading">
          <h1>Articles</h1>
          <p>Discover stories, ideas and insights.</p>
        </div>

        <div className="articles-list">
          {articles.map((article) => (
            <article
              className="article-card"
              key={article.slug}
            >
              <Link
                to={`/articles/${article.slug}`}
                className="article-title-link"
              >
                <h2 className="article-title">
                  {article.title}
                </h2>
              </Link>

              <p className="article-description">
                {article.description}
              </p>
            </article>
          ))}
        </div>

        <div className="pagination">
          <button
            className="pagination-button"
            disabled={page === 1}
            onClick={() => handlePageChange(page - 1)}
          >
            Назад
          </button>

          <span className="pagination-info">
            Страница {page} из {totalPages}
          </span>

          <button
            className="pagination-button"
            disabled={page >= totalPages}
            onClick={() => handlePageChange(page + 1)}
          >
            Вперед
          </button>
        </div>
      </main>
    </LoaderAndError>
  );
}

export default ArticlesPage;
