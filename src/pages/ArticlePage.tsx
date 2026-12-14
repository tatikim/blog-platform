import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../services/useAuth";
import { deleteArticle } from "../services/authService";
import "../styles/ArticlePage.css";
import {
  favoriteArticle,
  unfavoriteArticle,
} from "../services/articleService";
type Article = {
  slug: string;
  title: string;
  description: string;
  body: string;
  author: {
    username: string;
  };
  favorited: boolean;
  favoritesCount: number;
};

type ArticleResponse = {
  article: Article;
};

function ArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [article, setArticle] = useState<Article | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!slug) return;

    fetch(
      `https://realworld.habsida.net/api/articles/${slug}`,
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load article");
        }

        return response.json();
      })
      .then((data: ArticleResponse) => {
        setArticle(data.article);
      })
      .catch((error) => {
        console.error(error);
        setError("Failed to load article");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  const isAuthor =
    user &&
    article &&
    user.username === article.author.username;

  const handleDelete = async () => {
    if (!slug || !user) return;

    try {
      setDeleting(true);

      await deleteArticle(slug, user.token);

      navigate("/articles");
    } catch (error) {
      console.error("Delete article error:", error);
      setError("Failed to delete article");
    } finally {
      setDeleting(false);
    }
  };
  const handleFavorite = async () => {
    if (!user || !article) {
      return;
    }

    try {
      const response = article.favorited
        ? await unfavoriteArticle(article.slug, user.token)
        : await favoriteArticle(article.slug, user.token);

      setArticle(response.article);
    } catch (error) {
      console.error("Error updating favorite:", error);
      setError("Failed to update favorite");
    }
  };
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error && !article) {
    return <p>{error}</p>;
  }

  if (!article) {
    return <p>Article not found</p>;
  }

  return (
    <div className="article-page">
      <h1>{article.title}</h1>

      <p>{article.description}</p>

      <div className="article-body">
        <ReactMarkdown>{article.body}</ReactMarkdown>
      </div>
      {isAuthor && (
        <div className="article-actions">
          <button
            className="btn btn-outline"
            onClick={() =>
              navigate(`/articles/${article.slug}/edit`)
            }
          >
            Edit Article
          </button>

          <button
            className="btn btn-danger"
            onClick={() => setShowModal(true)}
          >
            Delete Article
          </button>
        </div>
      )}
      {error && <p>{error}</p>}

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "8px",
              width: "300px",
              color: "black",
            }}
          >
            <h2>Delete Article</h2>

            <p>
              Are you sure you want to delete this article?
            </p>

            <button
              className="btn btn-secondary"
              onClick={() => setShowModal(false)}
              disabled={deleting}
            >
              Cancel
            </button>

            <button
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      )}
      <button
        className="btn btn-primary"
        onClick={handleFavorite}
        disabled={!user}
      >
        {article.favorited
          ? `Unlike (${article.favoritesCount})`
          : `Like (${article.favoritesCount})`}
      </button>
    </div>
  );
}

export default ArticlePage;
