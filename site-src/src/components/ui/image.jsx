import { cn } from "@/lib/utils";

export function Image({ fittingType = "fill", className, alt = "", ...rest }) {
  return (
    <img
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn(fittingType === "fit" ? "object-contain" : "object-cover", className)}
      {...rest}
    />
  );
}
