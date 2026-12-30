import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';
const cspHeader = `
        default-src 'self';
        script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''};
        style-src 'self' 'unsafe-inline';
        img-src 'self' blob: data:;
        font-src 'self';
        object-src 'none';
        base-uri 'self';
        form-action 'self';
        frame-ancestors 'none';
        upgrade-insecure-requests;
    `;

const nextConfig = {
    // Go fuck yourself
    agentRules: false,
    experimental: {
        agentUpgrade: false,
        agentFeedback: false,
        lightningCssFeatures: {
            exclude: ['light-dark'],
        },
    },
    headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: cspHeader.replace(/\s{2,}/g, ' ').trim(),
                    },
                ],
            },
        ];
    },
} satisfies NextConfig;

export default nextConfig;
