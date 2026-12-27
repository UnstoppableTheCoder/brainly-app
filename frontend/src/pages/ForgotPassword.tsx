import axios from "axios";
import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router";
import { BACKEND_URL } from "../constants/constants";
import toast from "react-hot-toast";
import useAuthContext from "../contexts/auth/useAuthContext";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { isLoggedIn } = useAuthContext();

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/users/forgot-password`,
        { email },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/login");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("Error sending the reset email: ", error);
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message);
        return;
      }

      toast.error(error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-[#dfe5de] bg-[#fbfcfa] px-3.5 py-3 text-sm text-[#26332c] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#6aa181] focus:ring-4 focus:ring-emerald-800/10 dark:border-gray-700 dark:bg-[#141c18] dark:text-gray-100 dark:placeholder:text-gray-500";

  return (
    <div className="flex-1 items-center flex justify-center flex-col">
      <div className="w-full max-w-lg px-5">
        <div className="flex w-full flex-col items-center gap-y-7 rounded-3xl border border-[#e7ebe5] bg-white p-6 shadow-[0_18px_60px_-30px_rgba(28,52,39,.25)] dark:border-gray-700 dark:bg-[#19221e] sm:p-8">
          <h1 className="text-3xl font-semibold tracking-[-.04em] text-[#1c2922] dark:text-white">
            Forgot Password
          </h1>
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-y-4"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className={inputStyle}
            />
            <div className="flex gap-5">
              <button
                type="submit"
                disabled={isLoading}
                className={`rounded-xl py-3 px-4 text-sm font-semibold text-white transition ${
                  isLoading
                    ? "cursor-not-allowed bg-[#87aa94]"
                    : "cursor-pointer bg-[#176b4a] hover:bg-[#12583c]"
                }`}
              >
                {isLoading ? "Sending Email..." : "Send Email"}
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => navigate("/login")}
                className="rounded-xl border border-[#dfe5de] bg-white px-4 py-3 text-sm font-semibold text-[#526057] transition hover:bg-[#f5f7f4] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
