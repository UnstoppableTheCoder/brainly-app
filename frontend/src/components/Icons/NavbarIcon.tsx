import { useState, type ReactNode } from "react";

export const NavbarIcon = ({
  children,
  tooltip,
}: {
  children: ReactNode;
  tooltip: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative flex flex-col items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span>{children}</span>
      {open && (
        <p className="pointer-events-none absolute -bottom-9 z-40 w-max rounded-lg border border-[#e7ebe5] bg-white px-3 py-1.5 text-xs font-medium text-[#435148] shadow-md dark:border-gray-700 dark:bg-[#202b24] dark:text-gray-100">
          {tooltip}
        </p>
      )}
    </div>
  );
};
