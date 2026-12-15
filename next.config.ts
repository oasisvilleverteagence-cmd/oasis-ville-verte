import type { NextConfig } from 'next';

const imageKitRemotePattern = (() => {
  const endpoint = process.env.IMAGEKIT_URL_ENDPOINT;
  if (!endpoint) return [];
  try {
    const parsed = new URL(endpoint);
    return [
      {
        protocol: parsed.protocol.replace(':', '') as 'https' | 'http',
        hostname: parsed.hostname,
        port: parsed.port || '',
        pathname: '/**',
      },
    ];
  } catch {
    return [];
  }
})();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
        port: '',
        pathname: '/**',
      },
      ...imageKitRemotePattern,
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, { dev }) => {
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;