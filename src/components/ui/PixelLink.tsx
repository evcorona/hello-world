import Link from "next/link";
import type { ComponentProps } from "react";
import { componentStyles } from "@/theme";
import { cn } from "@/lib/utils";

type PixelLinkVariant = keyof typeof componentStyles.pixelButton.variants;

interface PixelLinkProps extends ComponentProps<typeof Link> {
  variant?: PixelLinkVariant;
}

export function PixelLink({
  variant = "primary",
  className,
  children,
  ...props
}: PixelLinkProps) {
  return (
    <Link
      className={cn(
        componentStyles.pixelButton.base,
        componentStyles.pixelButton.variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
