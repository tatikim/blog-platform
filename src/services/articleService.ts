import { API_URL } from "./authService";

export const favoriteArticle = async (
  slug: string,
  token: string,
) => {
  const response = await fetch(
    `${API_URL}/articles/${slug}/favorite`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to favorite article");
  }

  return response.json();
};

export const unfavoriteArticle = async (
  slug: string,
  token: string,
) => {
  const response = await fetch(
    `${API_URL}/articles/${slug}/favorite`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Token ${token}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to unfavorite article");
  }

  return response.json();
};
