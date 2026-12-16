import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'security',
  },
  async redirects() {
    return [{ source: '/plans', destination: '/planes', permanent: true }];
  },
};

export default nextConfig;
