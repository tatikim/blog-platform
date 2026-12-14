export const API_URL = "https://realworld.habsida.net/api";
type SignUpData = {
  email: string;
  username: string;
  password: string;
};
type LoginData = {
  email: string;
  password: string;
};

type UserResponse = {
  user: {
    email: string;
    username: string;
    token: string;
  };
};

export async function registerUser(data: SignUpData) {
  const response = await fetch(
    "https://realworld.habsida.net/api/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user: {
          email: data.email,
          username: data.username,
          password: data.password,
        },
      }),
    },
  );

  const result: UserResponse = await response.json();

  if (!response.ok) {
    throw result;
  }

  return result.user;
}

export async function loginUser(data: LoginData) {
  const response = await fetch(
    "https://realworld.habsida.net/api/users/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user: {
          email: data.email,
          password: data.password,
        },
      }),
    },
  );

  const result: UserResponse = await response.json();

  if (!response.ok) {
    throw result;
  }

  return result.user;
}
type CurrentUserResponse = {
  user: {
    email: string;
    username: string;
    token: string;
  };
};

export async function getCurrentUser(token: string) {
  const response = await fetch(
    "https://realworld.habsida.net/api/user",
    {
      method: "GET",
      headers: {
        Authorization: `Token ${token}`,
      },
    },
  );

  const result: CurrentUserResponse = await response.json();

  if (!response.ok) {
    throw result;
  }

  return result.user;
}
type UpdateUserData = {
  username: string;
  email: string;
  password?: string;
  image?: string;
};

type UpdateUserResponse = {
  user: {
    email: string;
    username: string;
    token: string;
    image?: string;
  };
};

export async function updateUser(
  data: UpdateUserData,
  token: string,
) {
  const userData: UpdateUserData = {
    username: data.username,
    email: data.email,
  };

  if (data.password) {
    userData.password = data.password;
  }

  if (data.image) {
    userData.image = data.image;
  }

  const response = await fetch(
    "https://realworld.habsida.net/api/user",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        user: userData,
      }),
    },
  );

  const result: UpdateUserResponse = await response.json();

  if (!response.ok) {
    throw result;
  }

  return result.user;
}

type ArticleData = {
  title: string;
  description: string;
  body: string;
};

type ArticleResponse = {
  article: {
    slug: string;
    title: string;
    description: string;
    body: string;
  };
};

export async function createArticle(
  data: ArticleData,
  token: string,
) {
  const response = await fetch(
    "https://realworld.habsida.net/api/articles",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        article: {
          title: data.title,
          description: data.description,
          body: data.body,
        },
      }),
    },
  );

  const result: ArticleResponse = await response.json();

  if (!response.ok) {
    throw result;
  }

  return result.article;
}

export async function updateArticle(
  slug: string,
  data: ArticleData,
  token: string,
) {
  const response = await fetch(`${API_URL}/articles/${slug}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({
      article: {
        title: data.title,
        description: data.description,
        body: data.body,
      },
    }),
  });

  const responseText = await response.text();

  let result: ArticleResponse | null = null;

  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      result = null;
    }
  }

  if (!response.ok) {
    throw new Error(
      `Update failed. Status: ${response.status}. Response: ${responseText}`,
    );
  }

  return result?.article ?? {
    slug,
    title: data.title,
    description: data.description,
    body: data.body,
  };
}

export async function deleteArticle(
  slug: string,
  token: string,
) {
  const response = await fetch(`${API_URL}/articles/${slug}`, {
    method: "DELETE",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  if (!response.ok) {
    const responseText = await response.text();

    throw new Error(
      `Delete failed. Status: ${response.status}. Response: ${responseText}`,
    );
  }
}