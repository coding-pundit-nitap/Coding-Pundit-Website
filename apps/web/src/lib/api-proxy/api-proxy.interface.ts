export interface ProxyEndpoint {
  path: string;
  methods: readonly string[];
  maxRequestBytes?: number;
}
