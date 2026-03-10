
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { ReactNode, useEffect } from "react";

interface AuthCheckProps {
  children: ReactNode;
}

const AuthCheck: React.FC<AuthCheckProps> = ({ children }) => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return; // Do nothing while loading
    if (!session) router.push("/login"); // Redirect to login if not authenticated
  }, [session, status, router]);

  if (status === "loading") {
    return <div>Chargement...</div>; // Or your custom loading component
  }

  if (!session) {
    return null; // Or a message about redirecting
  }

  return <>{children}</>;
};

export default AuthCheck;