import { API_VERSION_PREFIX } from '@/lib/api/api-client.constants';
import {
  DEFAULT_MAX_REQUEST_BYTES,
  findProxyEndpoints,
  FORWARDED_REQUEST_HEADERS,
} from '@/lib/api-proxy';
import { env } from '@/lib/env';

export const runtime = 'nodejs';

interface AuthRouteContext {
  params: Promise<{ path: string[] }>;
}

function failure(
  message: string,
  status: number,
  code: 'FORBIDDEN' | 'INTERNAL_ERROR' | 'NOT_FOUND' | 'VALIDATION_ERROR' = 'INTERNAL_ERROR',
): Response {
  return Response.json(
    { error: { code, message }, requestId: 'web-proxy' },
    { status, headers: { 'Cache-Control': 'no-store' } },
  );
}

async function forwardAuthRequest(request: Request, context: AuthRouteContext): Promise<Response> {
  const { path } = await context.params;
  const endpoints = findProxyEndpoints(path.join('/'));
  const endpoint = endpoints.find(({ methods }) => methods.includes(request.method));

  if (endpoints.length === 0) {
    return failure('This API endpoint is not available through the website.', 404, 'NOT_FOUND');
  }

  if (!endpoint) {
    return failure(
      'This method is not available for the requested endpoint.',
      405,
      'VALIDATION_ERROR',
    );
  }

  const allowedOrigins = [new URL(request.url).origin, new URL(env.siteUrl).origin];
  const originHeader = request.headers.get('origin');

  if (
    ['POST', 'PATCH', 'DELETE'].includes(request.method) &&
    (!originHeader || !allowedOrigins.includes(originHeader))
  ) {
    return failure('This request could not be verified.', 403, 'FORBIDDEN');
  }

  const headers = new Headers();

  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  try {
    let body: ArrayBuffer | undefined;

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      const { maxRequestBytes = DEFAULT_MAX_REQUEST_BYTES } = endpoint;
      const declaredLength = Number(request.headers.get('content-length') ?? 0);

      if (declaredLength > maxRequestBytes) {
        return failure('The request is too large.', 413, 'VALIDATION_ERROR');
      }

      body = await request.arrayBuffer();

      if (body.byteLength > maxRequestBytes) {
        return failure('The request is too large.', 413, 'VALIDATION_ERROR');
      }
    }

    const incomingUrl = new URL(request.url);
    const upstreamPath = path.map(encodeURIComponent).join('/');
    const upstreamUrl = new URL(
      `${API_VERSION_PREFIX}/${upstreamPath}${incomingUrl.search}`,
      env.apiBaseUrl,
    );
    const upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body,
      cache: 'no-store',
      redirect: 'manual',
      signal: request.signal,
    });
    const responseHeaders = new Headers({ 'Cache-Control': 'no-store' });
    const contentType = upstream.headers.get('content-type');

    if (contentType) responseHeaders.set('content-type', contentType);

    for (const cookie of upstream.headers.getSetCookie()) {
      responseHeaders.append('set-cookie', cookie);
    }

    return new Response(upstream.status === 204 ? null : upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch {
    return failure('The service is temporarily unavailable. Please try again.', 502);
  }
}

export async function GET(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}

export async function POST(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}

export async function PATCH(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}

export async function DELETE(request: Request, context: AuthRouteContext): Promise<Response> {
  return forwardAuthRequest(request, context);
}
