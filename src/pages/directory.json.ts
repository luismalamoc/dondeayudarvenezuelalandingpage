import type { APIRoute } from 'astro'
import { buildDirectoryJson } from '../lib/feeds'

export const GET: APIRoute = () =>
  new Response(buildDirectoryJson('es'), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  })
