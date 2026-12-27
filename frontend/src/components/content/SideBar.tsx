import { BookOpen, FileText, Layers3, Link2, Play, Radio } from "lucide-react";
import useContents from "../../contexts/content/useContents";
import type { Options } from "../../types/components/content/Sidebar.type";

const SideBar = () => {
  const { filter, setFilter } = useContents();
  const options: (Options[number] & { icon: typeof Layers3 })[] = [
    { label: "Everything", value: "all", icon: Layers3 },
    { label: "YouTube", value: "youtube", icon: Play },
    { label: "Twitter / X", value: "twitter", icon: Radio },
    { label: "Documents", value: "document", icon: FileText },
    { label: "Articles", value: "article", icon: BookOpen },
    { label: "Other links", value: "other", icon: Link2 },
  ];
  return <aside className="shrink-0 lg:w-[218px]">
    <div className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[.15em] text-[#9aa39c] lg:mb-3">Your library</div>
    <nav aria-label="Filter saved content" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
      {options.map(({ label, value, icon: Icon }) => <button key={value} onClick={() => setFilter(value)} aria-pressed={filter === value} className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${filter === value ? "bg-[#e4f0e8] text-[#176b4a] dark:bg-emerald-950/70 dark:text-emerald-300" : "text-[#66736b] hover:bg-white hover:text-[#26372e] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"}`}>
        <Icon size={17} strokeWidth={1.8}/><span>{label}</span>
      </button>)}
    </nav>
  </aside>;
};

export default SideBar;
