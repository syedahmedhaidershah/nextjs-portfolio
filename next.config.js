const basePath = process.env.NEXT_BASE_PATH || '';
module.exports = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  reactStrictMode: true,
  trailingSlash: true,
};
