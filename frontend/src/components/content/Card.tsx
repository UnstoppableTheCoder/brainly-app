import { Copy, Pencil, Trash } from "lucide-react";
import type { ContentType } from "../../types/content.type";
import Modal from "../modals/content/ContentModal";
import type { Types } from "mongoose";
import toast from "react-hot-toast";
import { BACKEND_URL } from "../../constants/constants";
import useContents from "../../contexts/content/useContents";
import { useState } from "react";
import Icon from "../Icons/CardIcon";
import Embed from "../embed/Embed";
import Tags from "../Tags";

const Card = ({ content }: { content: ContentType }) => {
  const { setContents } = useContents();
  const [isCopying, setIsCopying] = useState(false);
  const iconStyle =
    "grid size-8 place-items-center rounded-lg text-[#8a958d] transition hover:bg-[#eef3ee] hover:text-[#176b4a] dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-emerald-300";

  const editNote = () => {
    const element = document.getElementById(
      `content_edit_modal_${content._id}`
    ) as HTMLDialogElement | null;
    element?.showModal();
  };

  const deleteNote = async (id: Types.ObjectId) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/contents/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Error deleting the note");
      }

      const result = await response.json();

      if (result.success) {
        toast.success(result.message);
        setContents((prev) =>
          prev.filter((content) => content._id !== result.data.content._id)
        );
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : String(error));
    }
  };

  const handleCopyLink = (linkType: string, link: string) => {
    setIsCopying(true);
    const formattedLink = getFormattedLink(linkType, link);
    navigator.clipboard.writeText(formattedLink).then(() => toast.success("Link copied"));
    setTimeout(() => setIsCopying(false), 2000);
  };

  const getFormattedLink = (linkType: string, link: string) => {
    switch (linkType) {
      case "youtube":
        return link.replace("/embed/", "/watch?v=");
      case "twitter":
        return link.replace("twitter.com", "x.com");
      default:
        return link;
    }
  };

  return (
    <article className="group flex min-h-[330px] flex-col rounded-2xl border border-[#e7ebe5] bg-white p-4 shadow-[0_3px_12px_rgba(30,50,38,.035)] transition duration-200 hover:-translate-y-0.5 hover:border-[#d5e2d8] hover:shadow-[0_14px_36px_-20px_rgba(30,70,46,.25)] dark:border-gray-700 dark:bg-[#19221e] dark:hover:border-gray-600">
      <div className="flex h-full flex-col gap-y-3">
        {/* Card heading */}
        <div className="flex items-center gap-2">
          <a
            href={getFormattedLink(content.linkType, content.link)}
            target="_blank"
            rel="noreferrer"
          >
            <div className={iconStyle}>
              <Icon linkType={content.linkType} />
            </div>
          </a>
          <div className="min-w-0 flex-1 truncate text-left text-sm font-semibold text-[#26332c] dark:text-gray-100">
            {content.title}
          </div>
          <div className="relative">
            {isCopying && (
              <span className="absolute -top-8 -left-5 rounded-lg bg-[#26372e] px-3 py-1 text-xs text-white shadow">
                Copied
              </span>
            )}
            <button type="button" aria-label="Copy link" onClick={() => handleCopyLink(content.linkType, content.link)}
              className={iconStyle}
            >
              <Copy />
            </button>
          </div>
          <button type="button" aria-label="Edit saved item" className={iconStyle} onClick={editNote}>
            <Pencil />
          </button>
          <button type="button" aria-label="Delete saved item" onClick={() => {
              if (content._id) deleteNote(content._id);
            }}
            className={iconStyle}
          >
            <Trash />
          </button>
        </div>

        {/* Card Content */}
        <div className="flex-1 flex flex-col gap-y-4">
          <Embed linkType={content.linkType} link={content.link} />

          {/* Tags */}
          <div className="flex flex-wrap gap-x-2 gap-y-2 font-medium">
            <Tags content={content} />
          </div>
        </div>

        <p className="mt-1 border-t border-[#eef0ec] pt-3 text-xs text-[#929a94] dark:border-gray-700">
          Saved{" "}
          {content.createdAt &&
            new Date(content.createdAt).toLocaleDateString()}
        </p>

        <Modal
          type="edit"
          modalId={`content_edit_modal_${content._id}`}
          content={content}
        />
      </div>
    </article>
  );
};

export default Card;
