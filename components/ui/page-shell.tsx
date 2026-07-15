import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  width?: "default" | "narrow" | "wide";
  className?: string;
};

export function PageShell({
  children,
  width = "default",
  className = "",
}: PageShellProps) {
  const widthClass =
    width === "narrow" ? "shell shell--narrow" : width === "wide" ? "shell shell--wide" : "shell";

  return (
    <div className={`page ${className}`.trim()}>
      <div className={widthClass}>{children}</div>
    </div>
  );
}
