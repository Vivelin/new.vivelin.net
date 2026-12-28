import { ProfileProvider } from '@/contexts/ProfileContext';
import { getProfile } from '@/lib/profile';
import type { Metadata } from 'next';
import '../globals.css';
import './layout.css';
import localFont from 'next/font/local';

export const metadata: Metadata = {
    title: {
        default: 'Vivelin.net',
        template: '%s@Vivelin.net',
    },
};

const piazzolla = localFont({
    src: [
        {
            path: '../fonts/Piazzolla[opsz,wght].woff2',
            style: 'normal',
        },
        {
            path: '../fonts/Piazzolla-Italic[opsz,wght].woff2',
            style: 'italic',
        },
    ],
    fallback: ['serif'],
    variable: '--font-piazzolla',
});

const alegreyaSans = localFont({
    src: [
        {
            path: '../fonts/AlegreyaSans-Regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../fonts/AlegreyaSans-Bold.woff2',
            weight: '700',
            style: 'normal',
        },
        {
            path: '../fonts/AlegreyaSans-Black.woff2',
            weight: '1000',
            style: 'normal',
        },
    ],
    fallback: ['sans'],
    variable: '--font-alegreyaSans',
});

export default async function RootLayout(props: LayoutProps<'/'>) {
    const profile = await getProfile();

    return (
        <html lang="en" className={`${piazzolla.variable} ${alegreyaSans.variable}`}>
            <body>
                <ProfileProvider profile={profile}>
                    {props.header}
                    {props.children}
                    {props.footer}
                </ProfileProvider>
            </body>
        </html>
    );
}
