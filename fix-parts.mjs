import fs from 'fs';

for (let i = 1; i <= 6; i++) {
  const f = `import-part-${i}-products.sql`;
  if (!fs.existsSync(f)) continue;

  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/'active'/g, "'published'");

  s = s.replace(/('\{)([^']*?)('\}::text\[\])/g, (m, a, inner, b) => {
    if (!inner.trim()) return m;
    const parts = inner.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    return a + parts.slice(0, 3).join(',') + b;
  });

  fs.writeFileSync(f, s, 'utf8');
  console.log('Fixed ' + f);
}
