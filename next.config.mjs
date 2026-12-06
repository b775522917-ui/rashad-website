/** @type {import('next').NextConfig} */
const isPreview = process.env.PREVIEW === '1';
const basePath = process.env.BASE_PATH || '';
const nextConfig = {
  ...(basePath ? { basePath } : {}),
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  ...(isPreview ? { assetPrefix: '.' } : {}),
};
export default nextConfig;
