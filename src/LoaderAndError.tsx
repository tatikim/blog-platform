import { ReactNode } from "react";

type LoaderAndErrorProps = {
  loading: boolean;
  error: string | null;
  children: ReactNode;
};

function LoaderAndError({
  loading,
  error,
  children,
}: LoaderAndErrorProps) {
  if (loading) {
    return <p>Загрузка...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return <>{children}</>;
}

export default LoaderAndError;
