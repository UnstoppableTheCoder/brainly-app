import { ArrowUpRight, BookOpenText, FileText, Link2 } from "lucide-react";

const LinkPreview = ({ link, label }: { link: string; label: string }) => {
  let host = link;
  try { host = new URL(link).hostname.replace(/^www\./, ""); } catch { /* Keep the supplied value visible. */ }
  const Icon = label === "Document" ? FileText : label === "Article" ? BookOpenText : Link2;
  return <a href={link} target="_blank" rel="noreferrer" className="flex min-h-48 flex-col justify-between rounded-xl border border-[#edf0eb] bg-gradient-to-br from-[#f5f8f4] to-[#eef3eb] p-5 transition hover:border-[#d4e2d6] dark:border-gray-700 dark:from-[#202b24] dark:to-[#19221e] dark:hover:border-gray-600">
    <span className="grid size-11 place-items-center rounded-xl bg-white text-[#52745d] shadow-sm dark:bg-gray-800 dark:text-emerald-300"><Icon size={20}/></span>
    <span className="mt-8 flex items-end justify-between gap-3"><span className="min-w-0"><span className="block text-sm font-semibold text-[#26332c] dark:text-gray-100">Open {label.toLowerCase()}</span><span className="mt-1 block truncate text-xs text-[#929a94]">{host}</span></span><ArrowUpRight size={17} className="shrink-0 text-[#789080]"/></span>
  </a>;
};
export default LinkPreview;
