import { type ChangeEvent } from "react";
import { options } from "../../constants/linkTypeOptions";
import type { LinkType } from "../../types/content.type";

export default function TypesInput({
  name,
  linkType,
  onChange,
}: {
  name: string;
  linkType: LinkType;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}) {
  const inputStyle =
    "w-full rounded-xl border border-[#dfe5de] bg-[#fbfcfa] px-3.5 py-3 text-sm text-[#26332c] outline-none transition focus:border-[#6aa181] focus:ring-4 focus:ring-emerald-800/10 dark:border-gray-700 dark:bg-[#141c18] dark:text-gray-100";

  return (
    <select
      className={`${inputStyle} cursor-pointer`}
      onChange={onChange}
      name={name}
      {...(linkType ? { value: linkType } : { value: "Select the type" })}
    >
        <option className="text-gray-600" value="" disabled={true}>
        Select the type
      </option>
      {options.map((option, index) => (
        <option key={index} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
