const fs = require('node:fs');

const GRAPHQL_ENDPOINT = 'https://leetcode.com/graphql';
const USERNAME = 'Jerry_lin23';

async function getLeetCodeStats() {
  const query = `
    query userProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      referer: 'https://leetcode.com',
    },
    body: JSON.stringify({
      query,
      variables: { username: USERNAME },
    }),
  });

  if (!response.ok) {
    throw new Error(`LeetCode API returned ${response.status}`);
  }

  const payload = await response.json();
  const matchedUser = payload.data?.matchedUser;
  if (!matchedUser) {
    throw new Error('User not found');
  }

  const stats = matchedUser.submitStats.acSubmissionNum;
  const countFor = (diff) => stats.find((item) => item.difficulty === diff)?.count ?? 0;

  return {
    username: matchedUser.username,
    solved: countFor('All'),
    easy: countFor('Easy'),
    medium: countFor('Medium'),
    hard: countFor('Hard'),
    ranking: matchedUser.profile?.ranking ?? null,
  };
}

function generateSVG(stats) {
  const totalDiff = stats.easy + stats.medium + stats.hard;
  const barWidth = 455;
  const easyW = totalDiff > 0 ? (barWidth * stats.easy) / totalDiff : 0;
  const mediumW = totalDiff > 0 ? (barWidth * stats.medium) / totalDiff : 0;
  const hardW = Math.max(0, barWidth - easyW - mediumW);

  const formatNum = (n) => new Intl.NumberFormat('en-US').format(n);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="195" viewBox="0 0 495 195" fill="none">
  <defs>
    <clipPath id="lc-card-clip">
      <rect x="0.5" y="0.5" width="494" height="194" rx="10" />
    </clipPath>
    <clipPath id="lc-bar-clip">
      <rect x="20" y="164" width="455" height="8" rx="4" />
    </clipPath>
    <linearGradient id="lc-bg" x1="0" y1="0" x2="0" y2="195" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#121211" />
      <stop offset="100%" stop-color="#0c0c0b" />
    </linearGradient>
    <linearGradient id="lc-sheen" x1="40" y1="0" x2="455" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f2f0e8" stop-opacity="0" />
      <stop offset="50%" stop-color="#e07449" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#f2f0e8" stop-opacity="0" />
    </linearGradient>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .mono { font-family: 'SFMono-Regular', ui-monospace, Menlo, Monaco, Consolas, monospace; }
  </style>

  <g clip-path="url(#lc-card-clip)">
    <rect width="495" height="195" fill="url(#lc-bg)" />
    <rect x="0" y="0.5" width="495" height="1" fill="url(#lc-sheen)" />
  </g>
  <rect x="0.5" y="0.5" width="494" height="194" rx="10" stroke="#262624" stroke-width="1" />

  <!-- Top Brand Row -->
  <text x="20" y="28" class="mono" font-size="9.5" letter-spacing="1.3" fill="#e07449">03 · LEETCODE</text>
  <text x="20" y="47" class="sans" font-size="14.5" font-weight="600" fill="#f2f0e8">Problem Solving</text>
  <text x="475" y="38" text-anchor="end" class="mono" font-size="10.5" fill="#848178">@${USERNAME} ↗</text>
  <line x1="20" y1="60" x2="475" y2="60" stroke="#222220" stroke-width="1" />

  <!-- Solved Tile -->
  <g transform="translate(20, 72)">
    <rect width="131" height="62" rx="6" fill="#161614" stroke="#e07449" stroke-opacity="0.32" stroke-width="1" />
    <rect x="14" y="15" width="5" height="5" fill="#e07449" />
    <text x="25" y="21" class="mono" font-size="8.5" letter-spacing="1.2" fill="#848178">SOLVED</text>
    <text x="14" y="49" class="sans" font-size="22" font-weight="600" fill="#e07449">${formatNum(stats.solved)}</text>
  </g>

  <!-- Easy Tile -->
  <g transform="translate(161, 72)">
    <rect width="98" height="62" rx="6" fill="#161614" stroke="#262624" stroke-width="1" />
    <rect x="12" y="15" width="5" height="5" fill="#73b58e" />
    <text x="22" y="21" class="mono" font-size="8.5" letter-spacing="1.2" fill="#848178">EASY</text>
    <text x="12" y="48" class="sans" font-size="19" font-weight="600" fill="#f2f0e8">${formatNum(stats.easy)}</text>
  </g>

  <!-- Medium Tile -->
  <g transform="translate(269, 72)">
    <rect width="98" height="62" rx="6" fill="#161614" stroke="#262624" stroke-width="1" />
    <rect x="12" y="15" width="5" height="5" fill="#d4a359" />
    <text x="22" y="21" class="mono" font-size="8.5" letter-spacing="1.2" fill="#848178">MEDIUM</text>
    <text x="12" y="48" class="sans" font-size="19" font-weight="600" fill="#f2f0e8">${formatNum(stats.medium)}</text>
  </g>

  <!-- Hard Tile -->
  <g transform="translate(377, 72)">
    <rect width="98" height="62" rx="6" fill="#161614" stroke="#262624" stroke-width="1" />
    <rect x="12" y="15" width="5" height="5" fill="#d96c6c" />
    <text x="22" y="21" class="mono" font-size="8.5" letter-spacing="1.2" fill="#848178">HARD</text>
    <text x="12" y="48" class="sans" font-size="19" font-weight="600" fill="#f2f0e8">${formatNum(stats.hard)}</text>
  </g>

  <!-- Distribution Bar -->
  <text x="20" y="155" class="mono" font-size="8.5" letter-spacing="1.2" fill="#848178">DIFFICULTY DISTRIBUTION</text>
  <text x="475" y="155" text-anchor="end" class="mono" font-size="9.5" fill="#9e9b90">${stats.easy} easy · ${stats.medium} med · ${stats.hard} hard</text>
  <rect x="20" y="164" width="455" height="8" rx="4" fill="#1e1e1c" />
  <g clip-path="url(#lc-bar-clip)">
    <rect x="20" y="164" width="${easyW.toFixed(1)}" height="8" fill="#73b58e" />
    <rect x="${(20 + easyW).toFixed(1)}" y="164" width="${mediumW.toFixed(1)}" height="8" fill="#d4a359" />
    <rect x="${(20 + easyW + mediumW).toFixed(1)}" y="164" width="${hardW.toFixed(1)}" height="8" fill="#d96c6c" />
  </g>
</svg>
`;
}

async function main() {
  try {
    console.log('Fetching LeetCode stats...');
    const stats = await getLeetCodeStats();
    console.log('Fetched stats:', stats);

    const svgContent = generateSVG(stats);
    fs.writeFileSync('leetcode_stats.svg', svgContent);
    console.log('Generated leetcode_stats.svg successfully!');
  } catch (error) {
    console.error('Failed to generate LeetCode SVG:', error);
    process.exit(1);
  }
}

main();
