import Image from "next/image";
import { MissingPhoto } from "@/components/missing-photo";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  src: string | null;
  alt: string;
  className?: string;
  preload?: boolean;
};

export function ProductImage({
  src,
  alt,
  className,
  ...props
}: ProductImageProps) {
  if (!src) return <MissingPhoto className={className} />;
  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      width={500}
      height={500}
      className={cn("max-w-full object-contain", className)}
    />
  );
}

export function ProductCutout({ src, ...props }: ProductImageProps) {
  return (
    <ProductImage
      {...props}
      src={src && `/cutout?photo=${encodeURIComponent(src)}`}
    />
  );
}

export function ProductShadow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mx-auto -mt-2 block h-3.5 w-4/5 bg-radial-[closest-side] from-foreground/30 to-transparent",
        className,
      )}
    />
  );
}
