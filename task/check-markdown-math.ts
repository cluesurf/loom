/**
 * Permanent GitHub Markdown MathJax Hygiene Gate (`pnpm check:math`)
 *
 * Scans all Markdown files (excluding build/cache/tmp directories) for
 * GitHub GFM + MathJax rendering hazards.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ROOT = process.argv[2] ?? PACKAGE_ROOT
const SKIP_DIRECTORIES = new Set(['node_modules', '.git', '.lake', 'tmp', 'dist', 'host', 'target'])

function collectMarkdownFiles(directory: string, output: string[] = []): string[] {
  const entries = readdirSync(directory).sort()
  for (let index = 0; index < entries.length; index += 1) {
    const name = entries[index]!
    if (SKIP_DIRECTORIES.has(name)) continue
    const fullPath = join(directory, name)
    const stats = statSync(fullPath)
    if (stats.isDirectory()) {
      collectMarkdownFiles(fullPath, output)
    } else if (name.endsWith('.md')) {
      output.push(fullPath)
    }
  }
  return output
}

const files = collectMarkdownFiles(ROOT)
const violations: string[] = []

for (let fileIndex = 0; fileIndex < files.length; fileIndex += 1) {
  const filePath = files[fileIndex]!
  const relativePath = relative(ROOT, filePath)
  const lines = readFileSync(filePath, 'utf8').split('\n')
  let inCodeFence = false
  let inDisplayBlock = false

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const line = lines[lineIndex]!
    const trimmed = line.trim()
    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence
      continue
    }
    if (inCodeFence) continue
    if (trimmed === '$$') {
      inDisplayBlock = !inDisplayBlock
      continue
    }
    if (inDisplayBlock) {
      if (line.includes('\\!')) {
        violations.push(`${relativePath}:${lineIndex + 1} [backslash_bang_multiline_display] ${trimmed}`)
      }
      if (line.includes('*')) {
        violations.push(`${relativePath}:${lineIndex + 1} [bare_asterisk_multiline_display] ${trimmed}`)
      }
      continue
    }

    const withoutCode = line.replace(/`[^`]*`/g, (match) => ' '.repeat(match.length))

    const inlineRegex = /(?<!\$)\$(?!\$)([^$\n]+?)(?<!\$)\$(?!\$)/g
    let match: RegExpExecArray | null
    while ((match = inlineRegex.exec(withoutCode)) !== null) {
      const expression = match[1]!
      const hazards: string[] = []
      if (expression.includes('*')) hazards.push('bare_asterisk_inline_math')
      if (expression.includes('\\!')) hazards.push('backslash_bang_inline_math')
      if (trimmed.startsWith('|') && /(?<!\\)\|/.test(expression)) {
        hazards.push('raw_pipe_in_table_math')
      }
      if (/^\s|\s$/.test(expression)) hazards.push('edge_space_in_inline_math')
      if (hazards.length > 0) {
        violations.push(
          `${relativePath}:${lineIndex + 1} [${hazards.join(', ')}] $${expression}$`,
        )
      }
    }

    const displayRegex = /\$\$([^$\n]+?)\$\$/g
    while ((match = displayRegex.exec(withoutCode)) !== null) {
      const expression = match[1]!
      const hazards: string[] = []
      if (expression.includes('\\!')) hazards.push('backslash_bang_display_math')
      if (expression.includes('*')) hazards.push('bare_asterisk_display_math')
      if (hazards.length > 0) {
        violations.push(
          `${relativePath}:${lineIndex + 1} [${hazards.join(', ')}] $$${expression}$$`,
        )
      }
    }

    const withoutDisplay = withoutCode.replace(/\$\$[^$\n]+?\$\$/g, '')
    const singleDollars = (withoutDisplay.match(/(?<!\\)\$/g) ?? []).length
    if (singleDollars % 2 !== 0) {
      violations.push(
        `${relativePath}:${lineIndex + 1} [unbalanced_dollar_count=${singleDollars}] ${trimmed}`,
      )
    }
  }
}

if (violations.length > 0) {
  for (let index = 0; index < violations.length; index += 1) {
    console.error(`FAIL check:math | ${violations[index]}`)
  }
  process.exit(1)
}

console.log(`PASS check:math | markdown_files=${files.length} | hazards=0`)
