import localFont from 'next/font/local';

export const piazzolla = localFont({
    src: [
        {
            path: './fonts/Piazzolla[opsz,wght].woff2',
            style: 'normal',
        },
        {
            path: './fonts/Piazzolla-Italic[opsz,wght].woff2',
            style: 'italic',
        },
    ],
    fallback: ['serif'],
    variable: '--font-piazzolla',
});

export const alegreyaSans = localFont({
    src: [
        {
            path: './fonts/AlegreyaSans-Regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: './fonts/AlegreyaSans-Bold.woff2',
            weight: '700',
            style: 'normal',
        },
        {
            path: './fonts/AlegreyaSans-Black.woff2',
            weight: '1000',
            style: 'normal',
        },
    ],
    fallback: ['sans'],
    variable: '--font-alegreyaSans',
});
