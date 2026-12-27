import type { ContentType } from "../types/content.type";

const Tags = ({ content }: { content: ContentType }) => {
  const tagStyle =
    "rounded-full bg-[#edf4ee] px-2.5 py-1 text-[11px] font-medium text-[#52745d] dark:bg-emerald-950/60 dark:text-emerald-300";

  return (
    <>
      {content.tags.map((t) => (
        <div
          key={String(t._id)}
          className={`${tagStyle} cursor-default`}
        >
          {t.tag}
        </div>
      ))}
    </>
  );
};

export default Tags;
