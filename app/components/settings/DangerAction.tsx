import { ReactNode } from "react";

interface DangerActionProps {
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
  variant: "warning" | "destructive" | "success" | "orange";
  icon?: ReactNode;
  disabled?: boolean;
}

const variantStyles = {
  warning: {
    border: "border-amber-500/20",
    bg: "bg-amber-500/5",
    text: "text-amber-500",
    hover: "hover:bg-amber-500 hover:text-white",
  },
  destructive: {
    border: "border-rose-500/20",
    bg: "bg-rose-500/5",
    text: "text-rose-500",
    hover: "hover:bg-rose-500 hover:text-white",
  },
  success: {
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/5",
    text: "text-emerald-500",
    hover: "hover:bg-emerald-500 hover:text-white",
  },
  orange: {
    border: "border-orange-500/20",
    bg: "bg-orange-500/5",
    text: "text-orange-500",
    hover: "hover:bg-orange-500 hover:text-white",
  },
};

export default function DangerAction({
  title,
  description,
  buttonText,
  onClick,
  variant,
  icon,
  disabled = false,
}: DangerActionProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={`p-6 border ${styles.border} ${styles.bg} rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4`}
    >
      <div>
        <p className="font-bold text-white">{title}</p>
        <p className="text-sm text-neutral-500 max-w-md">{description}</p>
      </div>
      <button
        onClick={onClick}
        disabled={disabled}
        className={`px-4 py-2 cursor-pointer ${styles.bg} border ${styles.border} ${styles.text} text-sm font-medium rounded-lg ${styles.hover} transition-all whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {icon}
        {buttonText}
      </button>
    </div>
  );
}
