import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { BACKEND_URL } from "../constants/constants";
import { useNavigate, useParams } from "react-router";
import { Loader2, MailCheck } from "lucide-react";

const VerifyEmail = () => {
  const [isVerifying, setIsVerifying] = useState(false);
  const { token } = useParams();
  const navigate = useNavigate();

  const handleEmailVerification = async () => {
    setIsVerifying(true);
    try {
      const response = await axios.get(
        `${BACKEND_URL}/api/v1/users/verify-email/${token}`
      );

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error verifying the email: ", error);
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message);
        return;
      }

      toast.error(error instanceof Error ? error.message : String(error));
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <main className="flex min-h-[70vh] flex-1 items-center justify-center px-5 py-12">
      <section className="w-full max-w-lg rounded-[28px] border border-[#e7ebe5] bg-white p-8 text-center shadow-[0_24px_80px_-40px_rgba(28,52,39,.3)] dark:border-gray-700 dark:bg-[#19221e]">
      <div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-[#e8f3eb] text-[#176b4a] dark:bg-emerald-950 dark:text-emerald-300"><MailCheck size={24}/></div>
      <h1 className="text-3xl font-semibold tracking-[-.04em] text-[#1c2922] dark:text-white">Verify your email</h1>
      <p className="mt-3 text-sm leading-6 text-[#758179] dark:text-gray-400">Confirm your email address to finish setting up your Brainly account.</p>
      <button
        disabled={isVerifying}
        onClick={handleEmailVerification}
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#176b4a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#12583c] disabled:cursor-not-allowed disabled:opacity-60"
      >
        Verify Email {isVerifying && <Loader2 className="animate-spin" />}
      </button>
      </section>
    </main>
  );
};

export default VerifyEmail;
