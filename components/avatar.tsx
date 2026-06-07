import { initials } from "@/lib/format";

const sizes = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm",
};

export function Avatar({
  name,
  gradient,
  size = "md",
}: {
  name: string;
  gradient: string;
  size?: keyof typeof sizes;
}) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-bold text-white ring-2 ring-white dark:ring-white/10 ${gradient} ${sizes[size]}`}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}
