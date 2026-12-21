// Generate the experiment catalog from the registry, so the catalog file and
// the code are one source of truth. Run with `npx tsx test/catalog.ts`.

import { writeFileSync } from 'node:fs'
import { allExperiments } from '@/test/scaffold/suite'
import '@/test/experiment/all'

const header = 'code,test,category,depth,paper,title'

const rows = allExperiments()
  .slice()
  .sort((left, right) => {
    const leftCode = left.code ?? ''
    const rightCode = right.code ?? ''

    if (leftCode === '' || rightCode === '') {
      if (leftCode !== rightCode) {
        return leftCode === '' ? 1 : -1
      }
    } else {
      const byCode = leftCode.localeCompare(rightCode)

      if (byCode !== 0) {
        return byCode
      }
    }

    return left.id.localeCompare(right.id)
  })
  .map(entry => {
    const title = entry.title.replace(/"/g, '""')

    return `${entry.code ?? ''},${entry.id},${entry.category},${entry.depth},${entry.paper},"${title}"`
  })

writeFileSync('test/catalog.csv', [header, ...rows].join('\n') + '\n')
console.log(`wrote ${rows.length} experiments to test/catalog.csv`)
