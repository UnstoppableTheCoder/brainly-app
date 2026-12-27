import SideBar from "../components/content/SideBar";
import Cards from "../components/content/Cards";
import { Navigate } from "react-router";
import useAuthContext from "../contexts/auth/useAuthContext";

const Content = ({ needsLogIn }: { needsLogIn: boolean }) => {
  const { isLoggedIn, isLoading } = useAuthContext();
  if (needsLogIn && !isLoggedIn && !isLoading) return <Navigate to="/login" replace />;
  if (needsLogIn && isLoading) return <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#77837a]">Loading your library…</div>;

  return <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:gap-10 lg:px-10 lg:py-11">
    <SideBar />
    <section className="min-w-0 flex-1"><Cards /></section>
  </main>;
};

export default Content;
