import { ProfileProvider } from '@/contexts/ProfileContext';
import { getProfile } from '@/lib/profile';
import type { Metadata } from 'next';
import '../globals.css';
import { alegreyaSans, piazzolla } from '../fonts';

export const metadata: Metadata = {
    title: {
        default: 'Vivelin.net',
        template: '%s@Vivelin.net',
    },
};

export default async function RootLayout(props: LayoutProps<'/'>) {
    const profile = await getProfile();

    return (
        <html lang="en" className={`${piazzolla.variable} ${alegreyaSans.variable}`}>
            <body>
                <ProfileProvider profile={profile}>
                    {props.children}
                    {props.footer}
                </ProfileProvider>
            </body>
        </html>
    );
}
