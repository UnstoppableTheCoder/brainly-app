import toast from "react-hot-toast";
import { BACKEND_URL } from "../constants/constants";
import useAuthContext from "../contexts/auth/useAuthContext";
import { useState } from "react";
import { Loader } from "lucide-react";

const VerificationLink = () => {
  const [isSending, setIsSending] = useState(false);
  const { user, isLoggedIn } = useAuthContext();

  const handleSendVerificationLink = async () => {
    setIsSending(true);
    try {
      const response = await fetch(
        `${BACKEND_URL}/api/v1/users/send-verification-email-link`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ email: user.email }),
        }
      );

      const result = await response.json();

      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.log("Error sending verification link: ", error);
      toast.error(error instanceof Error ? error.message : String(error));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="pointer-events-none absolute top-3 z-20 flex w-full justify-center px-4">
      {isLoggedIn && !user.isVerified && (
        <div className="pointer-events-auto flex max-w-3xl flex-col gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 shadow-sm dark:border-amber-900 dark:bg-amber-950/70 dark:text-amber-200 sm:flex-row sm:items-center">
          <p>Verify your email to keep your account secure.</p>
          <button
            disabled={isSending}
            onClick={handleSendVerificationLink}
            className="inline-flex items-center font-semibold text-amber-800 hover:underline disabled:opacity-60 dark:text-amber-200"
          >
            {isSending ? <Loader className="animate-spin" /> : "Verify Now"}
          </button>
        </div>
      )}
    </div>
  );
};

export default VerificationLink;
