import { PATH_PARAM_PATTERNS, PROXY_ENDPOINTS } from './api-proxy.constants';
import type { ProxyEndpoint } from './api-proxy.interface';

function toPattern(path: string): RegExp {
  const source = path.replace(/:(\w+)/g, (_, name: string) => PATH_PARAM_PATTERNS[name] ?? '');

  return new RegExp(`^${source}$`);
}

const endpointPatterns = PROXY_ENDPOINTS.map((endpoint) => ({
  endpoint,
  pattern: toPattern(endpoint.path),
}));

export function findProxyEndpoints(path: string): ProxyEndpoint[] {
  return endpointPatterns
    .filter(({ pattern }) => pattern.test(path))
    .map(({ endpoint }) => endpoint);
}
