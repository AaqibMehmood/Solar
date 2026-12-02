import fs from 'fs';

function trimPgTextArray(sql) {
  return sql.replace(/('\{)([\s\S]*?)('\}::text\[\])/g, (full, open, body, close) => {
    const cleanBody = body.trim();
    if (!cleanBody) return full;

    const elements = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < cleanBody.length; i++) {
      const ch = cleanBody[i];
      const prev = i > 0 ? cleanBody[i - 1] : '';

      if (ch === '"' && prev !== '\\') {
        inQuotes = !inQuotes;
        current += ch;
      } else if (ch === ',' && !inQuotes) {
        elements.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }

    if (current.trim()) {
      elements.push(current.trim());
    }

    const capped = elements.slice(0, 3);
    return `${open}${capped.join(',')}${close}`;
  });
}

for (let i = 1; i <= 6; i++) {
  const file = `import-part-${i}-products.sql`;
  if (!fs.existsSync(file)) continue;

  const before = fs.readFileSync(file, 'utf8');
  const after = trimPgTextArray(before.replace(/'active'/g, "'published'"));
  fs.writeFileSync(file, after, 'utf8');
  console.log(`Trimmed & saved ${file}`);
}
