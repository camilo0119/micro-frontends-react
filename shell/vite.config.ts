import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation';
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const shellPort = Number(env.SHELL_PORT ?? 3000)
  const mfe1Port = Number(env.MFE1_PORT ?? 3001)
  const mfe2Port = Number(env.MFE2_PORT ?? 3002)
  
  // Determinar si estamos en modo desarrollo o producción
  const isDev = command === 'serve'
  
  // Configuración de federation: usar devRemote solo en desarrollo real
  // En preview/build usar remotes (requiere que los remotos estén en preview también)
  const federationConfig = {
    name: 'shell',
    mode: isDev ? 'development' : 'production',
    ...(isDev 
      ? {
          devRemote: {
            mfe1: `http://localhost:${mfe1Port}/assets/remoteEntry.js`,
            mfe2: `http://localhost:${mfe2Port}/assets/remoteEntry.js`,
          },
        }
      : {
          remotes: {
            mfe1: `http://localhost:${mfe1Port}/assets/remoteEntry.js`,
            mfe2: `http://localhost:${mfe2Port}/assets/remoteEntry.js`,
          },
        }
    ),
    shared: ['react', 'react-dom'],
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      federation(federationConfig),
    ],
    build: {
      modulePreload: false,
      target: 'esnext',
      minify: false,
      cssCodeSplit: false
    },
    server: {
      port: shellPort,
      strictPort: true,
    },
    preview: {
      port: shellPort,
      strictPort: true,
    },
  }
})
