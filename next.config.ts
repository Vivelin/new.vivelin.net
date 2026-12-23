import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    experimental: {
        lightningCssFeatures: {
            exclude: ['light-dark'],
        },
    },
};

export default nextConfig;
