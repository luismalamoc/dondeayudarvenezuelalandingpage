import type { APIRoute } from 'astro'
import { buildLlmsTxt } from '../../lib/feeds'

// Formato llms.txt (https://llmstxt.org): resumen legible por humanos y máquinas.
export const GET: APIRoute = () =>
  new Response(buildLlmsTxt('en'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
