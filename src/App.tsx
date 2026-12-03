
import "./App.css";
import { Suspense, lazy } from "react";
import {
  Link,
  Outlet,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";

const ArticlesPage = lazy(() => import("./pages/ArticlesPage.tsx"));
const ArticlePage = lazy(() => import("./pages/ArticlePage.tsx"));

function MainLayout() {
  return (
    <>
      <nav className="flex justify-center gap-2.5">
        <Link to="/articles">Articles</Link>
      </nav>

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
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
