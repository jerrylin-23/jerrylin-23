const fs = require('node:fs');

const USERNAME = 'jerrylin-23';
const EXCLUDED_LANGUAGES = new Set(['HTML', 'CSS', 'Procfile', 'Dockerfile']);
const headers = {
  accept: 'application/vnd.github+json',
  'user-agent': `${USERNAME}-profile-readme`,
};

if (process.env.GITHUB_TOKEN) {
  headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function github(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub API returned ${response.status} for ${path}`);
  return response.json();
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function shortLanguageName(name) {
  if (name === 'Jupyter Notebook') return 'Jupyter';
  return name.length > 12 ? `${name.slice(0, 11)}.` : name;
}

function cardFrame(indexTag, heading, metaRight, body, extraDefs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="195" viewBox="0 0 495 195" fill="none">
  <defs>
    <clipPath id="card-clip">
      <rect x="0.5" y="0.5" width="494" height="194" rx="10" />
    </clipPath>
    <linearGradient id="card-bg" x1="0" y1="0" x2="0" y2="195" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#121211" />
      <stop offset="100%" stop-color="#0c0c0b" />
    </linearGradient>
    <linearGradient id="card-sheen" x1="40" y1="0" x2="455" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f2f0e8" stop-opacity="0" />
      <stop offset="50%" stop-color="#e07449" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#f2f0e8" stop-opacity="0" />
    </linearGradient>
${extraDefs}
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .mono { font-family: 'SFMono-Regular', ui-monospace, Menlo, Monaco, Consolas, monospace; }
  </style>
  <g clip-path="url(#card-clip)">
    <rect width="495" height="195" fill="url(#card-bg)" />
    <rect x="0" y="0.5" width="495" height="1" fill="url(#card-sheen)" />
  </g>
  <rect x="0.5" y="0.5" width="494" height="194" rx="10" stroke="#262624" stroke-width="1" />
  <text x="20" y="28" class="mono" font-size="9.5" letter-spacing="1.3" fill="#e07449">${escapeXml(indexTag)}</text>
  <text x="20" y="47" class="sans" font-size="14.5" font-weight="600" fill="#f2f0e8">${escapeXml(heading)}</text>
  <text x="475" y="38" text-anchor="end" class="mono" font-size="10.5" fill="#848178">${escapeXml(metaRight)}</text>
  <line x1="20" y1="60" x2="475" y2="60" stroke="#222220" stroke-width="1" />
${body}
</svg>
`;
}

function statsSvg(profile, ownRepos, totalStars, distinctLanguages) {
  const sinceYear = profile.created_at ? new Date(profile.created_at).getUTCFullYear() : 2022;
  const tiles = [
    { label: 'REPOSITORIES', value: profile.public_repos, color: '#e07449' },
    { label: 'STARS EARNED', value: totalStars, color: '#d4a359' },
    { label: 'LANGUAGES', value: distinctLanguages, color: '#7aa2c4' },
  ];

  const tileMarkup = tiles.map((tile, index) => {
    const x = 20 + index * 155;
    return `  <g transform="translate(${x}, 72)">
    <rect width="145" height="66" rx="6" fill="#161614" stroke="#262624" stroke-width="1" />
    <rect x="14" y="16" width="5" height="5" fill="${tile.color}" />
    <text x="25" y="22" class="mono" font-size="8.5" letter-spacing="1.2" fill="#848178">${escapeXml(tile.label)}</text>
    <text x="14" y="51" class="sans" font-size="22" font-weight="600" fill="#f2f0e8">${escapeXml(tile.value)}</text>
  </g>`;
  }).join('\n');

  const footer = `  <g transform="translate(20, 150)">
    <rect width="455" height="26" rx="5" fill="#161614" stroke="#222220" stroke-width="1" />
    <text x="12" y="16.5" class="mono" font-size="10" fill="#9e9b90">${escapeXml(ownRepos)} original repos · active since ${escapeXml(sinceYear)}</text>
    <text x="443" y="16.5" text-anchor="end" class="mono" font-size="10" fill="#848178">github.com/${escapeXml(USERNAME)}</text>
  </g>`;

  return cardFrame('01 · GITHUB', 'Open Source Overview', `@${USERNAME} ↗`, `${tileMarkup}\n${footer}`);
}

function computeBarWidths(entries, totalWidth, minWidth) {
  const totalBytes = entries.reduce((sum, item) => sum + item.bytes, 0) || 1;
  const widths = entries.map((item) => Math.max(minWidth, Math.round((item.bytes / totalBytes) * totalWidth)));
  let diff = widths.reduce((sum, w) => sum + w, 0) - totalWidth;

  while (diff !== 0) {
    const step = diff > 0 ? -1 : 1;
    let targetIndex = -1;
    let bestWidth = -1;
    for (let i = 0; i < widths.length; i += 1) {
      if (step < 0 && widths[i] <= minWidth) continue;
      if (widths[i] > bestWidth) {
        bestWidth = widths[i];
        targetIndex = i;
      }
    }
    if (targetIndex === -1) break;
    widths[targetIndex] += step;
    diff += step;
  }

  return widths;
}

function languagesSvg(languages, scannedRepoCount) {
  const entries = languages.slice(0, 5);
  const colors = ['#e07449', '#d4a359', '#7aa2c4', '#73b58e', '#a89984'];

  if (entries.length === 0) {
    const emptyBody = '  <text x="20" y="116" class="mono" font-size="11" fill="#848178">No public language data available</text>';
    return cardFrame('02 · LANGUAGES', 'Code Distribution', 'Top 5 · Non-Fork', emptyBody);
  }

  const barWidth = 455;
  const totalBytes = entries.reduce((sum, item) => sum + item.bytes, 0) || 1;
  const widths = computeBarWidths(entries, barWidth, 10);

  let cursorX = 20;
  const barSegments = entries.map((item, index) => {
    const w = widths[index];
    const rect = `    <rect x="${cursorX}" y="74" width="${w}" height="8" fill="${colors[index]}" />`;
    cursorX += w;
    return rect;
  }).join('\n');

  const barMarkup = `  <rect x="20" y="74" width="${barWidth}" height="8" rx="4" fill="#1e1e1c" />
  <g clip-path="url(#lang-bar-clip)">
${barSegments}
  </g>`;

  const legendTiles = entries.map((item, index) => {
    const row = Math.floor(index / 3);
    const col = index % 3;
    const x = 20 + col * 155;
    const y = 98 + row * 40;
    const pct = ((item.bytes / totalBytes) * 100).toFixed(1);
    const label = shortLanguageName(item.name);

    return `  <g transform="translate(${x}, ${y})">
    <rect width="145" height="32" rx="5" fill="#161614" stroke="#222220" stroke-width="1" />
    <rect x="10" y="13" width="6" height="6" rx="1" fill="${colors[index]}" />
    <text x="22" y="19.5" class="sans" font-size="11" font-weight="500" fill="#f2f0e8">${escapeXml(label)}</text>
    <text x="135" y="19.5" text-anchor="end" class="mono" font-size="10" fill="#848178">${pct}%</text>
  </g>`;
  });

  if (entries.length === 5) {
    legendTiles.push(`  <g transform="translate(330, 138)">
    <rect width="145" height="32" rx="5" fill="#121211" stroke="#222220" stroke-width="1" stroke-dasharray="2 2" />
    <text x="72.5" y="19.5" text-anchor="middle" class="mono" font-size="9.5" fill="#848178">${escapeXml(scannedRepoCount)} repos · code only</text>
  </g>`);
  }

  const clipDef = '    <clipPath id="lang-bar-clip">\n      <rect x="20" y="74" width="455" height="8" rx="4" />\n    </clipPath>';
  return cardFrame('02 · LANGUAGES', 'Code Distribution', 'Top 5 · Non-Fork', `${barMarkup}\n${legendTiles.join('\n')}`, clipDef);
}

async function main() {
  const profile = await github(`/users/${USERNAME}`);
  const repos = await github(`/users/${USERNAME}/repos?per_page=100&sort=updated`);
  const ownRepos = repos.filter((repo) => !repo.fork);
  const totalStars = ownRepos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);

  const allTotals = new Map();
  const codeTotals = new Map();

  for (const repo of ownRepos) {
    const languages = await github(`/repos/${USERNAME}/${repo.name}/languages`);
    for (const [name, bytes] of Object.entries(languages)) {
      allTotals.set(name, (allTotals.get(name) || 0) + bytes);
      if (!EXCLUDED_LANGUAGES.has(name)) {
        codeTotals.set(name, (codeTotals.get(name) || 0) + bytes);
      }
    }
  }

  const activeTotals = codeTotals.size > 0 ? codeTotals : allTotals;
  const languages = [...activeTotals.entries()]
    .map(([name, bytes]) => ({ name, bytes }))
    .sort((a, b) => b.bytes - a.bytes);

  fs.writeFileSync('github_stats.svg', statsSvg(profile, ownRepos.length, totalStars, allTotals.size));
  fs.writeFileSync('top_languages.svg', languagesSvg(languages, ownRepos.length));
  console.log(`Updated stats for ${USERNAME}: ${profile.public_repos} repositories, ${totalStars} stars, ${languages.length} code languages.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
