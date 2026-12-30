import { ProfileProvider } from '@/contexts/ProfileContext';
import { getProfile } from '@/lib/profile';
import type { Metadata } from 'next';
import { alegreyaSans, piazzolla } from '../fonts';
import '../globals.css';
import './layout.css';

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
                    {props.header}
                    {props.children}
                    {props.footer}
                </ProfileProvider>
            </body>
        </html>
    );
}
