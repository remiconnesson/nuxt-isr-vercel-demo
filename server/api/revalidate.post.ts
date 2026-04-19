export default defineEventHandler(async (event) => {
  const { path } = await readBody<{ path: string }>(event)

  if (!path) {
    throw createError({
      status: 400,
      statusText: 'Missing "path" in request body'
    })
  }

  const { bypassToken } = useRuntimeConfig(event)
  const token = bypassToken

  if (!token) {
    throw createError({
      status: 500,
      statusText: 'BYPASS_TOKEN environment variable is not set. On-demand revalidation requires this token on Vercel.'
    })
  }

  // On Vercel, sending a HEAD (or GET) request with the
  // x-prerender-revalidate header purges the ISR cache for that path.
  const requestUrl = getRequestURL(event)
  const baseUrl = `${requestUrl.protocol}//${requestUrl.host}`

  const response = await fetch(`${baseUrl}${path}`, {
    method: 'HEAD',
    headers: {
      'x-prerender-revalidate': token
    }
  })

  if (!response.ok) {
    throw createError({
      status: 502,
      statusText: `Revalidation request failed with status ${response.status}`
    })
  }

  return {
    revalidated: true,
    path,
    message: `Successfully triggered revalidation for ${path}. The next request will serve the fresh page.`
  }
})
