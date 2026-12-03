import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoaderAndError from "../LoaderAndError";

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
      <div>
        {articles.map((article) => (
          <div key={article.slug}>
            <Link to={`/articles/${article.slug}`}>
              <h2>{article.title}</h2>
            </Link>

            <p>{article.description}</p>
          </div>
        ))}

        <div className="flex justify-center gap-2.5">
          <button
            disabled={page === 1}
            onClick={() => handlePageChange(page - 1)}
          >
            Назад
          </button>

          <span>
            Страница {page} из {totalPages}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() => handlePageChange(page + 1)}
          >
            Вперед
          </button>
        </div>
      </div>
    </LoaderAndError>
  );
}

export default ArticlesPage;
