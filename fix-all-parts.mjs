import fs from 'fs';

function fixArraysInSql(sql) {
  let out = '';
  let i = 0;

  while (i < sql.length) {
    const startMarker = "'{\"";
    const idx = sql.indexOf(startMarker, i);
    if (idx === -1) {
      out += sql.slice(i);
      break;
    }

    out += sql.slice(i, idx);
    const endMarker = "\"}'::text[]";
    const endIdx = sql.indexOf(endMarker, idx + startMarker.length);
    if (endIdx === -1) {
      out += sql.slice(idx);
      break;
    }

    const inside = sql.slice(idx + 2, endIdx + 1); // {"url1","url2",...}
    const innerContent = inside.slice(1, -1); // url1","url2",...

    // Split quoted elements cleanly
    const urls = [];
    const re = /"((?:\\.|[^"\\])*)"/g;
    let m;
    while ((m = re.exec(innerContent)) !== null) {
      urls.push(m[0]);
    }

    const capped = urls.slice(0, 3);
    out += "'{" + capped.join(',') + "}'::text[]";
    i = endIdx + endMarker.length;
  }

  return out;
}

for (let part = 1; part <= 6; part++) {
  const file = `import-part-${part}-products.sql`;
  if (!fs.existsSync(file)) continue;

  let text = fs.readFileSync(file, 'utf8');
  text = text.replace(/'active'/g, "'published'");
  text = fixArraysInSql(text);
  fs.writeFileSync(file, text, 'utf8');
  console.log(`Done: ${file}`);
}
