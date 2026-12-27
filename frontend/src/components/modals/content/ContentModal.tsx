import { useState, type ChangeEvent } from "react";
import TypesInput from "../../inputs/TypesInput";
import TextInput from "../../inputs/TextInput";
import TagsInput from "../../inputs/TagsInput";
import type { ContentPayloadTypes } from "../../../types/modals/content.type";
import type { ContentType } from "../../../types/content.type";
import ContentModalBtns from "./ContentModalBtns";

const ContentModal = ({
  type,
  modalId,
  content,
}: {
  type: string;
  modalId: string;
  content?: ContentType;
}) => {
  const [contentPayload, setContentPayload] = useState<ContentPayloadTypes>({
    title: content?.title || "",
    link: content?.link || "",
    linkType: content?.linkType || "",
    tags: content?.tags || [],
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setContentPayload((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <dialog
        id={modalId}
        className="modal absolute m-auto w-[min(94vw,560px)] rounded-[24px] border border-[#e7ebe5] bg-white p-6 text-[#26332c] shadow-[0_24px_80px_-30px_rgba(20,40,28,.35)] backdrop:bg-[#17211e]/35 dark:border-gray-700 dark:bg-[#19221e] dark:text-white sm:p-8"
      >
        <div className="space-y-5">
          <h3 className="text-center text-2xl font-semibold tracking-[-.04em] text-[#1c2922] dark:text-white">
            {type === "add" ? "Save something good" : "Edit saved item"}
          </h3>
          <div className="flex flex-col gap-y-3">
            <TextInput
              value={contentPayload.title}
              name="title"
              onChange={handleChange}
              placeholder="Enter your title"
            />
            <TextInput
              value={contentPayload.link}
              name="link"
              onChange={handleChange}
              placeholder="Enter your link"
            />
            <TypesInput
              name="linkType"
              linkType={contentPayload.linkType}
              onChange={handleChange}
            />
            <TagsInput
              contentPayload={contentPayload}
              setContentPayload={setContentPayload}
            />
            <div className="flex gap-5">
              <ContentModalBtns
                type={type}
                content={content!}
                contentPayload={contentPayload}
                setContentPayload={setContentPayload}
              />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ContentModal;
