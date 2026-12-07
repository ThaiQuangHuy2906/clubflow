import { defineConfig } from 'vite';

const proxy = { '/api': 'http://localhost:3001' };
const normalizeHtmlEol = {
  name: 'normalize-html-eol',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace(/\r\n?/g, '\n'),
  },
};

export default defineConfig({
  plugins: [normalizeHtmlEol],
  server: { proxy },
  preview: { proxy },
});
