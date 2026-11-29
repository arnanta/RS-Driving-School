// Bakes the rendered app into dist/index.html so search engines see the full
// page content (areas, prices, FAQ) without needing to run JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const template = await readFile(path.join(root, 'dist/index.html'), 'utf-8')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)

if (!template.includes('<!--app-html-->')) throw new Error('Missing <!--app-html--> placeholder in index.html')
await writeFile(path.join(root, 'dist/index.html'), template.replace('<!--app-html-->', render()))
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('Prerendered dist/index.html')
