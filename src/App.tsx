import Settings from "./pages/Settings";
import "./App.css";
import { Suspense, lazy } from "react";
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import Header from "./pages/Header";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute";
const NewArticlePage = lazy(
  () => import("./pages/new-article.tsx"),
);
const ArticlesPage = lazy(
  () => import("./pages/ArticlesPage.tsx"),
);
const ArticlePage = lazy(
  () => import("./pages/ArticlePage.tsx"),
);
const SignUp = lazy(() => import("./pages/SignUp.tsx"));
const SignIn = lazy(() => import("./pages/SignIn.tsx"));
const EditArticle = lazy(
  () => import("./pages/EditArticle"),
);

function MainLayout() {
  return (
    <>
      <Header />

      <Suspense fallback={<div>Загрузка...</div>}>
        <Outlet />
      </Suspense>
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <ArticlesPage />,
      },
      {
        path: "articles",
        element: <ArticlesPage />,
      },
      {
        path: "articles/:slug",
        element: <ArticlePage />,
      },
      {
        path: "sign-up",
        element: <SignUp />,
      },
      {
        path: "sign-in",
        element: <SignIn />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "new-article",
        element: (
          <PrivateRoute>
            <NewArticlePage />
          </PrivateRoute>
        ),
      },
      {
        path: "articles/:slug/edit",
        element: (
          <PrivateRoute>
            <EditArticle />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
