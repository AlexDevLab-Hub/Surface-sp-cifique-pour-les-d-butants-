import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

// GitHub Pages serves static files: emit an entry for each BrowserRouter path.
// This allows direct access and refresh without altering the hash section links.
function staticRouteEntries() {
  let outDir
  return {
    name: 'qpa-static-route-entries',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      for (const route of ['adsorption', 'determinations', 'equipements']) {
        const dir = resolve(outDir, route)
        await mkdir(dir, { recursive: true })
        await copyFile(resolve(outDir, 'index.html'), resolve(dir, 'index.html'))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), staticRouteEntries()],
  base: '/Surface-sp-cifique-pour-les-d-butants-/',
})
