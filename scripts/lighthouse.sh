#!/usr/bin/env bash
# Run Lighthouse (mobile + desktop) against a running production server.
# Usage: npm run build && npm start (port 3000) in one terminal, then:
#   bash scripts/lighthouse.sh [url]
set -euo pipefail
URL="${1:-http://localhost:3000}"
export CHROME_PATH="${CHROME_PATH:-/usr/bin/chromium}"
mkdir -p lighthouse
# Warm the Next.js image optimizer cache so the first run isn't measuring cold resizes
curl -s -o /dev/null "$URL" || true
FLAGS="--headless=new --no-sandbox"
npx lighthouse "$URL" --quiet --chrome-flags="$FLAGS" --output=json --output-path=lighthouse/warmup.json >/dev/null 2>&1 || true
npx lighthouse "$URL" --quiet --chrome-flags="$FLAGS" --output=json --output=html --output-path=lighthouse/mobile >/dev/null 2>&1
npx lighthouse "$URL" --quiet --preset=desktop --chrome-flags="$FLAGS" --output=json --output=html --output-path=lighthouse/desktop >/dev/null 2>&1
for f in mobile desktop; do
  node -e "
const r=require('./lighthouse/$f.report.json');const c=r.categories,a=r.audits;
console.log('$f', Object.values(c).map(x=>x.title+': '+Math.round(x.score*100)).join(' | '));
console.log('   LCP',a['largest-contentful-paint'].displayValue,'| TBT',a['total-blocking-time'].displayValue,'| CLS',a['cumulative-layout-shift'].displayValue,'| FCP',a['first-contentful-paint'].displayValue,'| SI',a['speed-index'].displayValue);
for(const k of Object.keys(c))for(const ref of c[k].auditRefs){const au=a[ref.id];if(ref.weight>0&&au.score!==null&&au.score<0.9)console.log('   below 0.9:',k,ref.id,au.score,au.displayValue||'')}
"
done
