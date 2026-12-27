import axios from "axios";
import { CheckLine, Copy, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../../../constants/constants";
import toast from "react-hot-toast";
import useAuthContext from "../../../contexts/auth/useAuthContext";

const ShareModal = ({ modalId }: { modalId: string }) => {
  const [link, setLink] = useState("");
  const [isCopying, setIsCopying] = useState(false);
  const { isLoggedIn } = useAuthContext();

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/v1/links`, {
          credentials: "include",
        });

        const result = await response.json();

        if (result.success) {
          setLink(result.data.url);
        }
      } catch (error) {
        console.log("Error fetching the link: ", error);
        toast.error(error instanceof Error ? error.message : String(error));
      }
    };

    if (isLoggedIn) {
      fetchLink();
    }
  }, [isLoggedIn]);

  const handleCreateShareLink = async () => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/links`,
        { share: true },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setLink(response.data.data.url);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("Error creating the link: ", error);
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message);
        return;
      }

      toast.error(error instanceof Error ? error.message : String(error));
    }
  };

  const handleCopyLink = () => {
    setIsCopying(true);
    navigator.clipboard.writeText(link);

    setTimeout(() => setIsCopying(false), 2000);
  };

  const handleShareLinkDelete = async () => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/links`,
        { share: false },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setLink("");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("Error creating the link: ", error);
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message);
        return;
      }

      toast.error(error instanceof Error ? error.message : String(error));
    }
  };

  return (
    <div>
      <dialog
        id={modalId}
        className="modal absolute m-auto w-[min(94vw,560px)] rounded-[24px] border border-[#e7ebe5] bg-white px-6 pb-7 pt-6 text-[#26332c] shadow-[0_24px_80px_-30px_rgba(20,40,28,.35)] backdrop:bg-[#17211e]/35 dark:border-gray-700 dark:bg-[#19221e] dark:text-white sm:px-8"
      >
        <div className="space-y-7">
          <h3 className="text-center text-2xl font-semibold tracking-[-.04em] text-[#1c2922] dark:text-white">
            Share your library
          </h3>

          <div className="modal-action absolute top-3 right-3">
            <form method="dialog">
              <button aria-label="Close dialog" className="grid size-9 place-items-center rounded-xl text-[#718078] transition hover:bg-[#eff3ee] hover:text-[#176b4a] dark:text-gray-300 dark:hover:bg-gray-800">
                <X />
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-y-3">
            {link === "" ? (
              <button
                onClick={handleCreateShareLink}
                className="rounded-xl bg-[#176b4a] py-3 text-sm font-semibold text-white transition hover:bg-[#12583c]"
              >
                Create Share Link
              </button>
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#76827a] dark:text-gray-400">
                  Anyone with this link can view your saved collection.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#dfe5de] bg-[#f7f9f6] px-3 py-2.5 dark:border-gray-700 dark:bg-[#141c18]">
                    <span className="min-w-0 flex-1 truncate text-sm text-[#657269] dark:text-gray-300">{link}</span>
                    <button aria-label="Copy share link" onClick={handleCopyLink} className="grid size-8 shrink-0 place-items-center rounded-lg text-[#176b4a] hover:bg-white dark:text-emerald-300 dark:hover:bg-gray-800">
                      {isCopying ? <CheckLine size={17}/> : <Copy size={17}/>}
                    </button>
                  </div>

                  <div className="modal-action">
                    <form method="dialog">
                      <button
                        onClick={handleShareLinkDelete}
                        className="rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950/40"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ShareModal;
