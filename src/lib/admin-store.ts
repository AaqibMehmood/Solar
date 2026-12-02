import { randomUUID } from "node:crypto";
import { productRecords, brands, productCategories } from "@/data/catalog";
import { getSupabaseAdminClient, getSupabaseServerClient } from "@/lib/supabase-server";

export type AdminProduct = {
  id: string;
  name: string;
  nameAr?: string;
  categoryId: string;
  brandId?: string;
  model?: string;
  sku?: string;
  subcategory?: string;
  summary: string;
  description?: string;
  descriptionAr?: string;
  specs: string[];
  specifications: Record<string, string>;
  price?: number;
  salePrice?: number;
  wholesalePrice?: number;
  priceUnit?: string;
  currency: string;
  contactForPrice: boolean;
  showPrice: boolean;
  status: "published" | "draft";
  featured: boolean;
  stock: number;
  lowStock: number;
  searchCount?: number;
  popularityScore?: number;
  image: string;
  gallery: string[];
  alt: string;
  tags: string[];
  slug: string;
  seoTitle?: string;
  metaDescription?: string;
};

type Store = {
  products: AdminProduct[];
  brands: {
    id: string;
    name: string;
    status: "active" | "draft";
    logo?: string;
    website?: string;
  }[];
  categories: { id: string; label: string; subtitle: string; status: "active" | "draft" }[];
  activity: { id: string; actor: string; action: string; createdAt: string }[];
  settings: {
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
    tiktok: string;
    seoTitle: string;
    seoDescription: string;
  };
};

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  category_id: string | null;
  brand_id: string | null;
  model_number: string | null;
  sku: string | null;
  short_description: string;
  regular_price: number | string | null;
  sale_price: number | string | null;
  stock_quantity: number;
  low_stock_alert: number;
  contact_for_price: boolean;
  show_price: boolean;
  images: string[];
  specs: string[];
  search_count: number;
  popularity_score: number;
  status: "published" | "draft";
  featured: boolean;
  price_unit: string | null;
  currency: string;
  alt: string | null;
};
type CategoryRow = {
  id: string;
  name: string;
  subtitle: string | null;
  is_active: boolean;
};
type BrandRow = {
  id: string;
  name: string;
  status: "active" | "draft";
  logo: string | null;
  website: string | null;
};
type SettingsRow = {
  company_name: string | null;
  tagline: string | null;
  phone_number: string | null;
  additional_phone: string | null;
  whatsapp_number: string | null;
  email: string | null;
  address: string | null;
  head_office_address: string | null;
  logo: string | null;
  currency: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  youtube_url: string | null;
  tiktok_url: string | null;
  linkedin_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  catalog_initialized: boolean;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildUniqueCategorySlugs(
  categories: { id: string; label: string }[],
): Map<string, string> {
  const used = new Set<string>();
  const slugById = new Map<string, string>();

  categories.forEach((category, index) => {
    const base =
      slugify(category.label) ||
      slugify(category.id) ||
      `category-${index + 1}`;
    let candidate = base;
    if (used.has(candidate)) {
      const shortId = slugify(category.id).slice(0, 8) || String(index + 1);
      candidate = `${base}-${shortId}`;
      let counter = 2;
      while (used.has(candidate)) {
        candidate = `${base}-${shortId}-${counter}`;
        counter += 1;
      }
    }
    used.add(candidate);
    slugById.set(category.id, candidate);
  });

  return slugById;
}

function seedProduct(product: (typeof productRecords)[number], index: number): AdminProduct {
  return {
    id: product.id,
    name: product.name,
    categoryId: product.categoryId,
    ...(product.brandId ? { brandId: product.brandId } : {}),
    ...(product.model ? { model: product.model } : {}),
    ...(product.sku ? { sku: product.sku } : {}),
    ...(product.subcategory ? { subcategory: product.subcategory } : {}),
    summary: product.summary,
    specs: product.specs,
    specifications: {},
    ...(product.price !== undefined ? { price: product.price } : {}),
    ...(product.priceUnit ? { priceUnit: product.priceUnit } : {}),
    currency: "PKR",
    contactForPrice: product.price === undefined,
    showPrice: product.price !== undefined,
    status: "published",
    featured: index < 6,
    stock: product.price === undefined ? 0 : 25,
    lowStock: 5,
    image: "",
    gallery: [],
    alt: product.name,
    tags: [],
    slug: slugify(product.name),
  };
}

function createDefaultStore(): Store {
  return {
    products: productRecords.map(seedProduct),
    brands: brands.map((brand) => ({ ...brand, status: "active" as const })),
    categories: productCategories.map((category) => ({
      id: category.id,
      label: category.label,
      subtitle: "",
      status: "active",
    })),
    activity: [],
    settings: {
      companyName: "REINVENT ENERGIES",
      tagline: "Empowering Your Energy Choices",
      phone: "+92-55-3419847",
      additionalPhone: "+92 322 5478991",
      whatsapp: "+923225478991",
      email: "info@reinventenergies.com",
      address: "8 Sutlej Commercial, DC Colony, Gujranwala, Pakistan",
      headOfficeAddress:
        "Plaza #30, Rachna Villas Block, Commercial Zone 1, DHA Gujranwala, Pakistan",
      logo: "/src/assets/logo.jpg",
      currency: "PKR",
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: "",
      tiktok: "",
      seoTitle: "Reinvent Energies | Premium Solar Solutions in Pakistan",
      seoDescription:
        "Professional solar panel installation, inverter solutions and energy consultation in Pakistan.",
    },
  };
}

function normalizeStore(store: Partial<Store>): Store {
  const defaults = createDefaultStore();
  return {
    ...defaults,
    ...store,
    products: store.products ?? defaults.products,
    brands: store.brands ?? defaults.brands,
    categories: store.categories ?? defaults.categories,
    activity: store.activity ?? defaults.activity,
    settings: { ...defaults.settings, ...(store.settings ?? {}) },
  };
}

export async function readStore(): Promise<Store> {
  const client = getSupabaseServerClient();
  if (!client) return createDefaultStore();

  const [productResult, categoryResult, brandResult, settingsResult] = await Promise.all([
    client.from("products").select("*").order("created_at", { ascending: false }),
    client.from("categories").select("*").order("sort_order", { ascending: true }),
    client.from("brands").select("*").order("name", { ascending: true }),
    client.from("site_settings").select("*").eq("id", "main").maybeSingle(),
  ]);
  for (const result of [productResult, categoryResult, brandResult, settingsResult]) {
    if (result.error) throw new Error(`Supabase catalog read failed: ${result.error.message}`);
  }

  const store = createDefaultStore();
  const products = ((productResult.data ?? []) as ProductRow[]).map((record) => {
    const images = Array.isArray(record.images)
      ? record.images.filter((url) => typeof url === "string")
      : [];
    return {
      ...store.products.find((item) => item.id === record.id),
      id: record.id,
      name: record.name,
      slug: record.slug,
      categoryId: record.category_id ?? "",
      ...(record.brand_id ? { brandId: record.brand_id } : {}),
      ...(record.model_number ? { model: record.model_number } : {}),
      ...(record.sku ? { sku: record.sku } : {}),
      summary: record.short_description,
      specs: Array.isArray(record.specs) ? record.specs : [],
      ...(record.regular_price !== null ? { price: Number(record.regular_price) } : {}),
      ...(record.sale_price !== null ? { salePrice: Number(record.sale_price) } : {}),
      currency: record.currency,
      contactForPrice: record.contact_for_price,
      showPrice: record.show_price,
      status: record.status,
      featured: record.featured,
      stock: record.stock_quantity,
      lowStock: record.low_stock_alert,
      searchCount: record.search_count,
      popularityScore: Number(record.popularity_score),
      image: images[0] ?? "",
      gallery: images.slice(1, 3),
      alt: record.alt ?? record.name,
      ...(record.price_unit ? { priceUnit: record.price_unit } : {}),
      specifications: {},
      tags: [],
    };
  });
  const categories = ((categoryResult.data ?? []) as CategoryRow[]).map((record) => {
    return {
      id: record.id,
      label: record.name,
      subtitle: record.subtitle ?? "",
      status: record.is_active ? ("active" as const) : ("draft" as const),
    };
  });
  const storeBrands = ((brandResult.data ?? []) as BrandRow[]).map((record) => {
    return {
      id: record.id,
      name: record.name,
      status: record.status,
      ...(record.logo ? { logo: record.logo } : {}),
      ...(record.website ? { website: record.website } : {}),
    };
  });
  const settings = settingsResult.data as SettingsRow | null;
  store.products = products;
  const initialized = settings?.catalog_initialized === true;
  store.categories = categories.length || initialized ? categories : store.categories;
  store.brands = storeBrands.length || initialized ? storeBrands : store.brands;
  if (settings) {
    store.settings = {
      ...store.settings,
      companyName: settings.company_name ?? store.settings.companyName,
      tagline: settings.tagline ?? store.settings.tagline,
      phone: settings.phone_number ?? store.settings.phone,
      additionalPhone: settings.additional_phone ?? store.settings.additionalPhone,
      whatsapp: settings.whatsapp_number ?? store.settings.whatsapp,
      email: settings.email ?? store.settings.email,
      address: settings.address ?? store.settings.address,
      headOfficeAddress: settings.head_office_address ?? store.settings.headOfficeAddress,
      logo: settings.logo ?? store.settings.logo,
      currency: settings.currency ?? store.settings.currency,
      facebook: settings.facebook_url ?? "",
      instagram: settings.instagram_url ?? "",
      youtube: settings.youtube_url ?? "",
      tiktok: settings.tiktok_url ?? "",
      linkedin: settings.linkedin_url ?? "",
      seoTitle: settings.seo_title ?? "",
      seoDescription: settings.seo_description ?? "",
    };
  }
  if (
    products.length === 0 &&
    settings?.catalog_initialized !== true &&
    process.env["SUPABASE_SERVICE_ROLE_KEY"]
  ) {
    await writeStore(store);
  }
  return normalizeStore(store);
}

export async function writeStore(store: Store) {
  const client = getSupabaseAdminClient();
  const brandNames = new Map(store.brands.map((brand) => [brand.id, brand.name]));
  const result = await client.from("products").upsert(
    store.products.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug || slugify(product.name),
      category_id: product.categoryId || null,
      brand: product.brandId ? (brandNames.get(product.brandId) ?? product.brandId) : null,
      brand_id: product.brandId ?? null,
      model_number: product.model ?? null,
      sku: product.sku ?? null,
      short_description: product.summary,
      regular_price: product.price ?? null,
      sale_price: product.salePrice ?? null,
      stock_quantity: product.stock,
      low_stock_alert: product.lowStock,
      contact_for_price: product.contactForPrice,
      show_price: product.showPrice,
      images: [product.image, ...(product.gallery ?? [])].filter(Boolean).slice(0, 3),
      specs: product.specs,
      status: product.status,
      featured: product.featured,
      price_unit: product.priceUnit ?? null,
      currency: product.currency,
      alt: product.alt,
    })),
  );
  if (result.error) throw new Error(`Supabase product save failed: ${result.error.message}`);

  const categorySlugs = buildUniqueCategorySlugs(store.categories);
  const categoryResult = await client.from("categories").upsert(
    store.categories.map((category, index) => ({
      id: category.id,
      name: category.label,
      slug: categorySlugs.get(category.id) ?? `${slugify(category.label) || "category"}-${index + 1}`,
      subtitle: category.subtitle,
      sort_order: index,
      is_active: category.status === "active",
    })),
  );
  if (categoryResult.error)
    throw new Error(`Supabase category save failed: ${categoryResult.error.message}`);

  const brandResult = await client.from("brands").upsert(store.brands);
  if (brandResult.error)
    throw new Error(`Supabase brand save failed: ${brandResult.error.message}`);

  const settings = store.settings;
  const settingsResult = await client.from("site_settings").upsert({
    id: "main",
    whatsapp_number: settings.whatsapp,
    facebook_url: settings.facebook,
    instagram_url: settings.instagram,
    youtube_url: settings.youtube,
    tiktok_url: settings.tiktok,
    linkedin_url: settings.linkedin,
    phone_number: settings.phone,
    company_name: settings.companyName,
    tagline: settings.tagline,
    additional_phone: settings.additionalPhone,
    email: settings.email,
    address: settings.address,
    head_office_address: settings.headOfficeAddress,
    logo: settings.logo,
    currency: settings.currency,
    seo_title: settings.seoTitle,
    seo_description: settings.seoDescription,
    catalog_initialized: true,
    updated_at: new Date().toISOString(),
  });
  if (settingsResult.error)
    throw new Error(`Supabase site settings save failed: ${settingsResult.error.message}`);

  await deleteMissingRows(
    client,
    "products",
    store.products.map((item) => item.id),
  );
  await deleteMissingRows(
    client,
    "categories",
    store.categories.map((item) => item.id),
  );
  await deleteMissingRows(
    client,
    "brands",
    store.brands.map((item) => item.id),
  );
}

async function deleteMissingRows(
  client: ReturnType<typeof getSupabaseAdminClient>,
  table: "products" | "categories" | "brands",
  retainedIds: string[],
) {
  const query = await client.from(table).select("id");
  if (query.error) throw new Error(`Supabase ${table} read failed: ${query.error.message}`);
  const removedIds = (query.data ?? [])
    .map((row) => String((row as { id: string }).id))
    .filter((id) => !retainedIds.includes(id));

  if (table === "categories" && removedIds.length > 0) {
    const { error: unlinkError } = await client
      .from("products")
      .update({ category_id: null })
      .in("category_id", removedIds);
    if (unlinkError) {
      throw new Error(`Supabase product category unassign failed: ${unlinkError.message}`);
    }
  }

  for (const id of removedIds) {
    const result = await client.from(table).delete().eq("id", id);
    if (result.error) throw new Error(`Supabase ${table} delete failed: ${result.error.message}`);
  }
}

export async function saveProduct(
  input: Partial<Omit<AdminProduct, "price" | "salePrice" | "brandId">> & {
    price?: number | null;
    salePrice?: number | null;
    brandId?: string | null;
  },
  existingId?: string,
) {
  const store = await readStore();
  const id = existingId ?? randomUUID();
  const previous = store.products.find((product) => product.id === id);
  const now = new Date();
  const price = input.price === null ? undefined : (input.price ?? previous?.price);
  const salePrice = input.salePrice === null ? undefined : (input.salePrice ?? previous?.salePrice);
  const brandId = input.brandId === null ? undefined : (input.brandId ?? previous?.brandId);
  const product: AdminProduct = {
    id,
    name: input.name?.trim() || "Untitled product",
    categoryId: input.categoryId || "solar-panels",
    ...(input.nameAr !== undefined
      ? { nameAr: input.nameAr }
      : previous?.nameAr !== undefined
        ? { nameAr: previous.nameAr }
        : {}),
    ...(brandId !== undefined ? { brandId } : {}),
    ...(input.model !== undefined
      ? { model: input.model }
      : previous?.model
        ? { model: previous.model }
        : {}),
    ...(input.sku !== undefined ? { sku: input.sku } : previous?.sku ? { sku: previous.sku } : {}),
    ...(input.subcategory !== undefined
      ? { subcategory: input.subcategory }
      : previous?.subcategory
        ? { subcategory: previous.subcategory }
        : {}),
    summary: input.summary?.trim() || "",
    ...(input.description !== undefined
      ? { description: input.description }
      : previous?.description !== undefined
        ? { description: previous.description }
        : {}),
    ...(input.descriptionAr !== undefined
      ? { descriptionAr: input.descriptionAr }
      : previous?.descriptionAr !== undefined
        ? { descriptionAr: previous.descriptionAr }
        : {}),
    specs: input.specs ?? previous?.specs ?? [],
    specifications: input.specifications ?? previous?.specifications ?? {},
    ...(price !== undefined ? { price } : {}),
    ...(salePrice !== undefined ? { salePrice } : {}),
    ...(input.wholesalePrice !== undefined
      ? { wholesalePrice: input.wholesalePrice }
      : previous?.wholesalePrice !== undefined
        ? { wholesalePrice: previous.wholesalePrice }
        : {}),
    ...(input.priceUnit !== undefined
      ? { priceUnit: input.priceUnit }
      : previous?.priceUnit !== undefined
        ? { priceUnit: previous.priceUnit }
        : {}),
    currency: input.currency || "PKR",
    contactForPrice: input.contactForPrice ?? false,
    showPrice: input.showPrice ?? true,
    status: input.status || "draft",
    featured: input.featured ?? false,
    stock: input.stock ?? 0,
    lowStock: input.lowStock ?? 5,
    image: input.image || "",
    gallery: input.gallery ?? [],
    searchCount: input.searchCount ?? previous?.searchCount ?? 0,
    popularityScore: input.popularityScore ?? previous?.popularityScore ?? 0,
    alt: input.alt || input.name || "Reinvent Energies product",
    tags: input.tags ?? [],
    slug: slugify(input.slug || input.name || id),
    ...(input.seoTitle !== undefined
      ? { seoTitle: input.seoTitle }
      : previous?.seoTitle !== undefined
        ? { seoTitle: previous.seoTitle }
        : {}),
    ...(input.metaDescription !== undefined
      ? { metaDescription: input.metaDescription }
      : previous?.metaDescription !== undefined
        ? { metaDescription: previous.metaDescription }
        : {}),
  };

  if (existingId) {
    store.products = store.products.map((entry) => (entry.id === existingId ? product : entry));
  } else {
    store.products.unshift(product);
  }
  store.activity.unshift({
    id: randomUUID(),
    actor: "Administrator",
    action: `${existingId ? "Updated" : "Created"} product: ${product.name}`,
    createdAt: now.toISOString(),
  });
  await writeStore(store);
  return product;
}