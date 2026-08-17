import { componentStyles } from "@/theme";
import { cn } from "@/lib/utils";

type PixelButtonVariant = keyof typeof componentStyles.pixelButton.variants;

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PixelButtonVariant;
}

export function PixelButton({
  variant = "primary",
  className,
  children,
  ...props
}: PixelButtonProps) {
  return (
    <button
      className={cn(
        componentStyles.pixelButton.base,
        componentStyles.pixelButton.variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
