/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/my-website',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
