import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoaderAndError from "../LoaderAndError";
import ReactMarkdown from "react-markdown";

type Article = {
  slug: string;
  title: string;
  description: string;
  body: string;
};

function ArticlePage() {
  const { slug } = useParams();

  const [article, setArticle] = useState<Article | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log("ArticlePage mounted, slug:", slug);

    if (!slug) return;

    setLoading(true);
    setError(null);

    fetch(
      `https://realworld.habsida.net/api/articles/${slug}`,
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка загрузки статьи");
        }

        return response.json();
      })
      .then((data) => {
        console.log("Article data:", data.article);
        setArticle(data.article);
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  return (
    <LoaderAndError loading={loading} error={error}>
      {article && (
        <div>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
          <ReactMarkdown>{article.body}</ReactMarkdown>
          <button disabled>Like</button>
        </div>
      )}
    </LoaderAndError>
  );
}

export default ArticlePage;
