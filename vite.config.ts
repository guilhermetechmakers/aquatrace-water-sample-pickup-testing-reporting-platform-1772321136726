import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

// Ensures output directories exist before Rollup writes, preventing ENOENT errors
// (can occur with paths containing special chars or parallel write race conditions)
function ensureOutputDirs() {
  return {
    name: 'ensure-output-dirs',
    async buildStart() {
      const outDir = join(process.cwd(), 'dist', 'assets')
      await mkdir(outDir, { recursive: true })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [ensureOutputDirs(), react()],
})
