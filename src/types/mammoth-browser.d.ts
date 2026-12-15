declare module "mammoth/mammoth.browser" {
  type Api = { convertToHtml(input: { arrayBuffer: ArrayBuffer }): Promise<{ value: string; messages: unknown[] }> };
  export const convertToHtml: Api["convertToHtml"] | undefined;
  const api: Api | undefined;
  export default api;
}
