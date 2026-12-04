import fs from 'fs';

const BASE_URL = 'https://alladin.pk';
const CHUNK_SIZE = 250;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function esc(val) {
  if (val === null || val === undefined) return 'NULL';
  return "'" + String(val).replace(/'/g, "''") + "'";
}

function sqlArray(arr) {
  if (!arr || arr.length === 0) return "'{}'::text[]";
  const items = arr.map(
    (item) =>
      '"' +
      String(item)
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/'/g, "''") +
      '"'
  );
  return "'{" + items.join(',') + "}'::text[]";
}

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
}

function makeSlug(str) {
  return (
    String(str)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'item'
  );
}

async function fetchJson(url, retries = 5) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    await sleep(600);
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Accept: 'application/json,text/plain,*/*'
      }
    });

    if (res.status === 429) {
      const waitMs = attempt * 4000;
      console.log(`Rate limited (429). Waiting ${waitMs / 1000}s before retry ${attempt}/${retries}...`);
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }

    return res.json();
  }

  throw new Error(`HTTP 429 after ${retries} retries for ${url}`);
}

async function main() {
  console.log('1. Fetching collections (categories) from alladin.pk...');
  let collections = [];
  let page = 1;
  while (true) {
    const data = await fetchJson(`${BASE_URL}/collections.json?limit=250&page=${page}`);
    if (!data.collections || data.collections.length === 0) break;
    collections.push(...data.collections);
    page++;
  }
  console.log(`Found ${collections.length} collections.`);

  const productCategoryMap = new Map();
  const validCategories = [];

  for (let i = 0; i < collections.length; i++) {
    const col = collections[i];
    if (col.handle === 'all' || col.handle === 'frontpage') continue;

    validCategories.push({
      id: col.handle,
      name: col.title,
      slug: col.handle,
      subtitle: stripHtml(col.body_html).slice(0, 150) || `${col.title} products`,
      sort_order: i + 1
    });

    let pPage = 1;
    while (true) {
      try {
        const pData = await fetchJson(
          `${BASE_URL}/collections/${col.handle}/products.json?limit=250&page=${pPage}`
        );
        if (!pData.products || pData.products.length === 0) break;
        for (const p of pData.products) {
          if (!productCategoryMap.has(p.handle)) {
            productCategoryMap.set(p.handle, col.handle);
          }
        }
        pPage++;
      } catch {
        break;
      }
    }
  }

  validCategories.push({
    id: 'general-products',
    name: 'General Products',
    slug: 'general-products',
    subtitle: 'Solar and energy products',
    sort_order: validCategories.length + 1
  });

  console.log('2. Fetching all products from alladin.pk...');
  let allProducts = [];
  page = 1;
  while (true) {
    const data = await fetchJson(`${BASE_URL}/products.json?limit=250&page=${page}`);
    if (!data.products || data.products.length === 0) break;
    allProducts.push(...data.products);
    console.log(`Fetched page ${page} (${allProducts.length} products so far)...`);
    page++;
  }

  console.log(`Total products fetched: ${allProducts.length}`);

  let catSql = `BEGIN;\n`;
  for (const cat of validCategories) {
    catSql += `INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES (${esc(cat.id)}, ${esc(cat.name)}, ${esc(cat.slug)}, ${esc(cat.subtitle)}, ${cat.sort_order}, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;\n`;
  }
  catSql += `COMMIT;\n`;
  fs.writeFileSync('import-part-0-categories.sql', catSql, 'utf8');
  console.log('Saved import-part-0-categories.sql');

  const usedSlugs = new Set();
  let partNum = 1;

  for (let start = 0; start < allProducts.length; start += CHUNK_SIZE) {
    const slice = allProducts.slice(start, start + CHUNK_SIZE);
    let prodSql = `BEGIN;\n`;

    for (const p of slice) {
      const variant = (p.variants && p.variants[0]) || {};
      const parsedPrice = variant.price ? parseFloat(variant.price) : null;
      const parsedCompare = variant.compare_at_price ? parseFloat(variant.compare_at_price) : null;

      const finalRegular =
        parsedCompare && parsedCompare > 0
          ? parsedCompare
          : parsedPrice && parsedPrice > 0
            ? parsedPrice
            : null;
      const salePrice =
        parsedCompare && parsedPrice && parsedCompare > parsedPrice ? parsedPrice : null;

      const catId = productCategoryMap.get(p.handle) || 'general-products';
      let slug = makeSlug(p.handle || p.title);
      if (usedSlugs.has(slug)) slug = `${slug}-${p.id}`;
      usedSlugs.add(slug);

      const images = (p.images || []).map((img) => img.src).filter(Boolean).slice(0, 3);
      const shortDesc = stripHtml(p.body_html).slice(0, 500) || p.title;
      const brandName = p.vendor || null;
      const sku = variant.sku || null;
      const inStock = variant.available !== false;

      prodSql += `INSERT INTO public.products (
  id, name, slug, category_id, brand, brand_id, model_number, sku,
  short_description, regular_price, sale_price, stock_quantity, low_stock_alert,
  contact_for_price, show_price, images, specs, search_count, popularity_score,
  status, featured, price_unit, currency, alt, created_at
) VALUES (
  ${esc(String(p.id))},
  ${esc(p.title)},
  ${esc(slug)},
  ${esc(catId)},
  ${esc(brandName)},
  NULL,
  ${esc(sku)},
  ${esc(sku)},
  ${esc(shortDesc)},
  ${finalRegular !== null ? finalRegular : 'NULL'},
  ${salePrice !== null ? salePrice : 'NULL'},
  ${inStock ? 20 : 0},
  5,
  ${finalRegular ? 'false' : 'true'},
  ${finalRegular ? 'true' : 'false'},
  ${sqlArray(images)},
  '{}'::text[],
  0,
  0,
  'active',
  false,
  NULL,
  'PKR',
  ${esc(p.title)},
  NOW()
) ON CONFLICT (id) DO NOTHING;\n`;
    }

    prodSql += `COMMIT;\n`;
    const fileName = `import-part-${partNum}-products.sql`;
    fs.writeFileSync(fileName, prodSql, 'utf8');
    console.log(`Saved ${fileName} (${slice.length} products)`);
    partNum++;
  }

  let imgUpdateSql = `BEGIN;\n`;
  let updatedCount = 0;
  for (const p of allProducts) {
    const images = (p.images || []).map((img) => img.src).filter(Boolean).slice(0, 3);
    if (images.length > 0) {
      imgUpdateSql += `UPDATE public.products SET images = ${sqlArray(images)}, alt = ${esc(p.title)} WHERE id = ${esc(String(p.id))};\n`;
      updatedCount++;
    }
  }
  imgUpdateSql += `COMMIT;\n`;
  fs.writeFileSync('update-alladin-images.sql', imgUpdateSql, 'utf8');
  console.log(`Saved update-alladin-images.sql (${updatedCount} products with images)`);

  console.log('ALL DONE!');
}

main().catch((err) => {
  console.error('Error:', err.message);
});