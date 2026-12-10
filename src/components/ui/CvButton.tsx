import { cv } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadIcon } from "@/components/ui/Icons";

/** One-click download of the CV PDF. */
export function CvButton({
  variant = "primary",
  size = "md",
  className = "",
  label = "Download CV",
}: {
  variant?: "primary" | "glass";
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}) {
  return (
    <ButtonLink
      href={cv.href}
      download={cv.fileName}
      variant={variant}
      size={size}
      className={className}
    >
      <DownloadIcon className="size-4 transition-transform group-hover/btn:translate-y-0.5" />
      {label}
    </ButtonLink>
  );
}
