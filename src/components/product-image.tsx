import { useState } from "react";
import type { Product } from "@/data/site";

type Props = {
  product: Product;
  className?: string;
};

const DEFAULT_PRODUCT_IMAGE = "/mora-circuit/mora-aes-125-dc.webp";

export function ProductImage({ product, className = "" }: Props) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const image = product.image || DEFAULT_PRODUCT_IMAGE;
  const imageToRender =
    failedImage === image && image !== DEFAULT_PRODUCT_IMAGE ? DEFAULT_PRODUCT_IMAGE : image;

  if (failedImage === DEFAULT_PRODUCT_IMAGE && imageToRender === DEFAULT_PRODUCT_IMAGE) {
    return (
      <div
        role="img"
        aria-label={`Image unavailable for ${product.name}`}
        className={`grid place-items-center bg-slate-50 text-center text-xs text-slate-500 ${className}`}
      >
        <span>Product image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={imageToRender}
      alt={product.alt}
      width={1008}
      height={756}
      loading="lazy"
      decoding="async"
      onError={() => setFailedImage(imageToRender)}
      className={`h-full w-full object-contain ${className}`}
    />
  );
}
