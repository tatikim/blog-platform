import type {
  FormEvent,
  Dispatch,
  SetStateAction,
} from "react";

export type NewArticle = {
  title: string;
  description: string;
  body: string;
};

type ArticleFormProps = {
  article: NewArticle;
  setArticle: Dispatch<SetStateAction<NewArticle>>;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  buttonText: string;
};

function ArticleForm({
  article,
  setArticle,
  onSubmit,
  buttonText,
}: ArticleFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={article.title}
        onChange={(e) =>
          setArticle({ ...article, title: e.target.value })
        }
      />

      <input
        type="text"
        placeholder="Description"
        value={article.description}
        onChange={(e) =>
          setArticle({
            ...article,
            description: e.target.value,
          })
        }
      />

      <textarea
        placeholder="Article body"
        value={article.body}
        onChange={(e) =>
          setArticle({ ...article, body: e.target.value })
        }
      />

      <button type="submit" className="btn btn-primary">
        {buttonText}
      </button>

      
    </form>

    
  );
}

export default ArticleForm;
