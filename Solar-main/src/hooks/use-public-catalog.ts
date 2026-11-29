import { useEffect, useState } from "react";
import { products as imageFallbackProducts, type Product } from "@/data/site";
import type { AdminProduct } from "@/lib/admin-store";

export type PublicSettings = {
  companyName: string;
  tagline: string;
  phone: string;
  additionalPhone: string;
  whatsapp: string;
  email: string;
  address: string;
  headOfficeAddress: string;
  logo: string;
  currency: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  seoTitle: string;
  seoDescription: string;
};

export type PublicCatalog = {
  products: Product[];
  brands: {
    id: string;
    name: string;
    status: "active" | "draft";
    logo?: string;
    website?: string;
  }[];
  categories: { id: string; label: string; status: "active" | "draft" }[];
  settings: PublicSettings;
};

const fallbackMap = new Map(imageFallbackProducts.map((item) => [item.id, item]));

function mapAdminProduct(item: AdminProduct): Product {
  const existing = fallbackMap.get(item.id);
  return {
    id: item.id,
    name: item.name,
    categoryId: item.categoryId,
    brandId: item.brandId,
    model: item.model,
    sku: item.sku,
    subcategory: item.subcategory,
    summary: item.summary,
    specs: item.specs ?? [],
    price: item.showPrice === false || item.contactForPrice ? undefined : item.price,
    priceUnit: item.priceUnit,
    image: item.image || existing?.image || imageFallbackProducts[0]?.image || "",
    alt: item.alt || item.name,
    gallery: item.gallery?.length ? item.gallery : existing?.gallery,
  };
}

export function usePublicCatalog() {
  const [catalog, setCatalog] = useState<PublicCatalog | null>(null);

  useEffect(() => {
    fetch("/api/catalog", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data) return;
        setCatalog({
          ...data,
          products: Array.isArray(data.products)
            ? data.products.map((p: AdminProduct) => mapAdminProduct(p))
            : [],
          categories: Array.isArray(data.categories) ? data.categories : [],
        });
      })
      .catch(() => undefined);
  }, []);

  return catalog;
}