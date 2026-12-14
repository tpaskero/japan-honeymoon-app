import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Old tab addresses from before the Woodblock redesign.
  async redirects() {
    return [
      { source: '/plan', destination: '/trip', permanent: false },
      { source: '/food', destination: '/explore', permanent: false },
      { source: '/do', destination: '/explore', permanent: false },
      { source: '/budget', destination: '/money', permanent: false },
    ];
  },
};

export default nextConfig;
