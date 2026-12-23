import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: {
        default: 'Vivelin.net',
        template: '%s@Vivelin.net',
    },
};

export default function RootLayout(props: LayoutProps<'/'>) {
    return (
        <html lang="en">
            <body>
                {props.children}
                {props.footer}
            </body>
        </html>
    );
}
