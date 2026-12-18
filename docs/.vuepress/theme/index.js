const fs = require('fs')
const path = require('path')

// Only inline the six local, authored illustrations so their parts can move.
const illustrations = {}
for (const key of ['vision', 'proactive', 'mutual', 'token', 'suv', 'shield']) {
  const file = path.join(__dirname, '../public/img/research', key + '.svg')
  illustrations[key] = fs.readFileSync(file, 'utf8')
}

module.exports = {
  extend: '@vuepress/theme-default',
  define: () => ({ PAPER_ILLUSTRATIONS: illustrations })
}
