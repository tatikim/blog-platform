import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ArticleForm from "../components/ArticleForm";
import { updateArticle } from "../services/authService";
import { useAuth } from "../services/useAuth";

type ArticleData = {
  title: string;
  description: string;
  body: string;
};

type Article = ArticleData & {
  slug: string;
};

function EditArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [article, setArticle] = useState<ArticleData>({
    title: "",
    description: "",
    body: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    fetch(
      `https://realworld.habsida.net/api/articles/${slug}`,
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка загрузки статьи");
        }

        return response.json();
      })
      .then((data: { article: Article }) => {
        setArticle({
          title: data.article.title,
          description: data.article.description,
          body: data.article.body,
        });
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (!slug || !user) return;

    try {
      const updatedArticle = await updateArticle(
        slug,
        article,
        user.token,
      );

      navigate(`/articles/${updatedArticle.slug}`);
    } catch (error) {
      console.error("Update article error:", error);
      alert(JSON.stringify(error));
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Edit Article</h1>

      <ArticleForm
        article={article}
        setArticle={setArticle}
        onSubmit={handleSubmit}
        buttonText="Update Article"
      />
    </div>
  );
}

export default EditArticle;
