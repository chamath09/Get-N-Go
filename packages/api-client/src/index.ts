export type ApiClientConfig = {
  baseUrl: string;
};

export const createApiClient = (config: ApiClientConfig) => ({
  baseUrl: config.baseUrl,
});