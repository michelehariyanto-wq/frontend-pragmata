/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.search.yahoo.com',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'cdn.moviefone.com',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**'
      }
    ]
  }
};

module.exports = nextConfig;
