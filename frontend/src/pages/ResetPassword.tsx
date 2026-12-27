import { useState, type ChangeEvent, type FormEvent } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import useAuthContext from "../contexts/auth/useAuthContext";
import toast from "react-hot-toast";
import { BACKEND_URL } from "../constants/constants";

const ResetPassword = () => {
  const { token } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [passwords, setPasswords] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();
  const { isLoggedIn } = useAuthContext();

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!passwords.newPassword || !passwords.confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error("Password do not match");
      setPasswords({
        newPassword: "",
        confirmPassword: "",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `${BACKEND_URL}/api/v1/users/reset-password/${token}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(passwords),
        }
      );

      const result = await response.json();

      if (result.success) {
        toast.success(result.message);
        navigate("/login");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.log("Error sending the reset email: ", error);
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
            Reset Your Password
          </h1>
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-y-4"
          >
            <input
              type="password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              placeholder="New Password"
              className={inputStyle}
            />

            <input
              type="password"
              name="confirmPassword"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              placeholder="Confirm Password"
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
                {isLoading ? "Resetting..." : "Reset Password"}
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

export default ResetPassword;
