import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use('/api/*', cors())

// Health check
app.get('/api/health', (c) => c.json({ ok: true, app: 'المحاسب البسيط' }))

// Redirect root to the app page
app.get('/', (c) => c.redirect('/static/app'))

// Serve the main app page at /static/app (without extension, as in original URL)
app.get('/static/app', async (c) => {
  // The HTML file is served via the Cloudflare Pages static assets from public/static/app.html
  // But since /static/app doesn't have .html extension, we redirect to the .html variant
  return c.redirect('/static/app.html')
})

export default app
