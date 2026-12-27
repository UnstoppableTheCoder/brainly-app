import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type Dispatch,
  type KeyboardEvent,
  type MouseEvent,
  type SetStateAction,
} from "react";
import { v4 as uuidv4 } from "uuid";
import type { ContentPayloadTypes } from "../../types/modals/content.type";

export default function TagsInput({
  contentPayload,
  setContentPayload,
}: {
  contentPayload: ContentPayloadTypes;
  setContentPayload: Dispatch<SetStateAction<ContentPayloadTypes>>;
}) {
  const [tag, setTag] = useState("");
  const [editedTag, setEditedTag] = useState("");
  const [editingTagId, setEditingTagId] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const closeEditor = () => setEditingTagId("");
    document.body.addEventListener("click", closeEditor);
    return () => document.body.removeEventListener("click", closeEditor);
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value !== ",") {
      setTag(e.target.value);
    }
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const nextTag = tag.trim();
      if (!nextTag) return;
      setContentPayload((prev) => ({
        ...prev,
        tags: [...prev.tags, { _id: uuidv4(), tag: nextTag }],
      }));
      setTag("");
    } else if (e.key === "Backspace" && !tag) {
      // Later
    }
  };

  const handleTagDelete = (id: string) => {
    setContentPayload((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t._id !== id),
    }));
  };

  const handleTagChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditedTag(e.target.value);
  };

  const handleTagKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Enter" || e.key === ",") {
      setContentPayload((prev) => {
        return prev.map((tag, tagIndex) => tagIndex === index ? { ...tag, tag: editedTag.trim() } : tag);
      });
      setEditedTag("");
      inputRef.current!.focus();
      setEditingTagId("");
    } else if (e.key === "Backspace") {
      // do something here
    }
  };

  const handleTagInputClick = (
    e: MouseEvent<HTMLInputElement>,
    id: string,
    tag: string
  ) => {
    e.stopPropagation();
    setEditingTagId(id);
    setEditedTag(tag);
  };

  return (
    <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-xl border border-[#dfe5de] bg-[#fbfcfa] p-3 transition focus-within:border-[#6aa181] focus-within:ring-4 focus-within:ring-emerald-800/10 dark:border-gray-700 dark:bg-[#141c18]">
      {/* Tags */}
      {contentPayload.tags.map((t, index) => (
        <div
          key={String(t._id)}
          className={`flex items-center gap-1 rounded-full bg-[#e8f2ea] px-2.5 py-1 text-xs text-[#426b50] dark:bg-emerald-950 dark:text-emerald-300 ${
            editingTagId === t._id
              ? "border border-[#80a88a]"
              : "border border-transparent"
          }`}
        >
          <input
            type="text"
            value={editingTagId === t._id ? editedTag : t.tag}
            onChange={handleTagChange}
            onKeyDown={(e) => handleTagKeyDown(e, index)}
            onClick={(e) => handleTagInputClick(e, String(t._id), t.tag)}
            className="field-sizing-content min-w-4 bg-transparent outline-none"
          />

          <button type="button" aria-label={`Remove ${t.tag} tag`} onClick={() => handleTagDelete(String(t._id))} className="cursor-pointer rounded-full px-1 text-[#72907a] hover:bg-white/70 hover:text-rose-600">×</button>
        </div>
      ))}

      <input
        ref={inputRef}
        type="text"
        value={tag}
        placeholder="Add a tag and press enter"
        onChange={handleInputChange}
        onKeyDown={handleInputKeyDown}
        className="min-w-32 flex-1 bg-transparent text-sm text-[#26332c] outline-none placeholder:text-[#a0aaa2] dark:text-gray-100"
      />
    </div>
  );
}
