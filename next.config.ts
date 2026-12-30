import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    // Go fuck yourself
    agentRules: false,
    experimental: {
        agentUpgrade: false,
        agentFeedback: false,
        lightningCssFeatures: {
            exclude: ['light-dark'],
        },
    },
};

export default nextConfig;
