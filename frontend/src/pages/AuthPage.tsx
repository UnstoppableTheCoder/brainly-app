import { Navigate, NavLink } from "react-router";
import AuthForm from "../components/auth/AuthForm";
import useAuthContext from "../contexts/auth/useAuthContext";

const AuthPage = () => {
  const { isLoggedIn, isLoading } = useAuthContext();
  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  if (isLoading)
    return (
      <div className="flex items-center justify-center text-3xl font-bold h-screen">
        Loading...
      </div>
    );

  const pathname = window.location.pathname;
  const isSigningUp = pathname === "/signup";

  return (
      <div className="mx-auto flex w-full max-w-lg flex-1 items-center justify-center px-5 py-12">
      <div className="flex w-full flex-col items-center gap-6 rounded-3xl border border-[#e7ebe5] bg-white p-6 shadow-[0_18px_60px_-30px_rgba(28,52,39,.25)] dark:border-gray-700 dark:bg-[#19221e] sm:p-8">
        <div className="text-center">
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Welcome to Brainly</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] text-[#1c2922] dark:text-white">Keep your good finds close</h1>
        </div>
        {/* Toggle Buttons */}
        <div className="flex rounded-xl bg-[#f2f5f1] p-1 text-sm font-semibold dark:bg-gray-800">
          <NavLink to={"/signup"}>
            <button
              className={`w-28 rounded-lg py-2.5 transition ${isSigningUp ? "bg-white text-[#176b4a] shadow-sm dark:bg-[#27332c] dark:text-emerald-300" : "text-[#7c877f] hover:text-[#26332c] dark:text-gray-400 dark:hover:text-white"}`}
            >
              Sign up
            </button>
          </NavLink>
          <NavLink to={"/login"}>
            <button
              className={`w-28 rounded-lg py-2.5 transition ${!isSigningUp ? "bg-white text-[#176b4a] shadow-sm dark:bg-[#27332c] dark:text-emerald-300" : "text-[#7c877f] hover:text-[#26332c] dark:text-gray-400 dark:hover:text-white"}`}
            >
              Log in
            </button>
          </NavLink>
        </div>
        {/* Auth Form */}
        <AuthForm isSigningUp={isSigningUp} />
      </div>
    </div>
  );
};

export default AuthPage;
