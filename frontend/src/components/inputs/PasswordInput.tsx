import type { ChangeEvent } from "react";

export default function PasswordInput({
  name,
  placeholder,
  value,
  onChange,
}: {
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  const inputStyle =
    "w-full rounded-xl border border-[#dfe5de] bg-[#fbfcfa] px-3.5 py-3 text-sm text-[#26332c] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#6aa181] focus:ring-4 focus:ring-emerald-800/10 dark:border-gray-700 dark:bg-[#141c18] dark:text-gray-100 dark:placeholder:text-gray-500";

  return (
    <input
      type="password"
      name={name}
      placeholder={placeholder}
      className={inputStyle}
      value={value}
      onChange={onChange}
      required
    />
  );
}
