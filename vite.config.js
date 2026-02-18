import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    root: 'app/pages',
    server: {
        fs: {
            allow: ['../..']
        }
    },
    resolve: {
        alias: {
            '/src': resolve(__dirname, 'app/src')
        }
    }
})
