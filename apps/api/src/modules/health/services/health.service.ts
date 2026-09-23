import type { HealthStatus } from '../interfaces/health.interface';

export function getHealthStatus(): HealthStatus {
  return {
    status: 'ok',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  };
}
