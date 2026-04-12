import { defineConfig } from '@rsbuild/core'
import { pluginSass } from '@rsbuild/plugin-sass'

export default defineConfig({
  server: {
    port: 3211,
    host: '0.0.0.0',
    historyApiFallback: true,
  },

  dev: {
    writeToDisk: true,
    hmr: false,
    liveReload: false,
    watchFiles: {
      paths: ['src/**/*', 'public', 'package.json'],
    },
  },

  environments: {
    web: {
      plugins: [
        pluginSass(),
      ],

      source: {
        entry: {
          index: {
            import: './src/js/index.js',
            html: true,
          },
        },
      },

      html: {
        inject: 'body',
        template: 'src/index.html',
      },

      output: {
        distPath: {
          root: 'dist',
        },
        filename: {
          js: '[name].[contenthash].js',
          css: '[name].[contenthash].css',
          assets: '[name].[contenthash][ext]',
        },
        sourceMap: {
          js: 'source-map',
          css: true,
        },
      },
    },
  },
})
