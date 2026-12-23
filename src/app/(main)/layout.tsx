import { ProfileProvider } from '@/contexts/ProfileContext';
import { getProfile } from '@/lib/profile';
import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
    title: {
        default: 'Vivelin.net',
        template: '%s@Vivelin.net',
    },
};

export default async function RootLayout(props: LayoutProps<'/'>) {
    const profile = await getProfile();

    return (
        <html lang="en">
            <body>
                <ProfileProvider profile={profile}>
                    {props.header}
                    <main>{props.children}</main>
                    {props.footer}
                </ProfileProvider>
            </body>
        </html>
    );
}
