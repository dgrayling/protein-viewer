import { execSync } from 'node:child_process';
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The commit this build came from, logged to the console on load.
function git(args: string): string {
  try {
    return execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || 'unknown';
  } catch {
    return 'unknown';
  }
}

// https://vite.dev/config/
export default defineConfig({
  define: {
    __BUILD_COMMIT__: JSON.stringify(git('rev-parse --short HEAD')),
    __BUILD_SUBJECT__: JSON.stringify(git('log -1 --pretty=%s')),
  },
  plugins: [react()],
})
