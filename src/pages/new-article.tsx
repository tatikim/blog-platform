import { useState } from "react";
import { useAuth } from "../services/useAuth";
import { createArticle } from "../services/authService";
import { useNavigate } from "react-router-dom";
import ArticleForm, {
  type NewArticle,
} from "../components/ArticleForm";

function NewArticlePage() {
  const [article, setArticle] = useState<NewArticle>({
    title: "",
    description: "",
    body: "",
  });
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (
      !article.title.trim() ||
      !article.description.trim() ||
      !article.body.trim()
    ) {
      alert("All fields are required");
      return;
    }

    if (!user) {
      return;
    }

    try {
      const createdArticle = await createArticle(
        article,
        user.token,
      );

      navigate(`/articles/${createdArticle.slug}`);
    } catch (error) {
      console.error(error);
      alert("Failed to create article");
    }
  };

  return (
    <div>
      <h1>New Article</h1>

      <ArticleForm
        article={article}
        setArticle={setArticle}
        onSubmit={handleSubmit}
        buttonText="Publish Article"
      />
    </div>
  );
}

export default NewArticlePage;
