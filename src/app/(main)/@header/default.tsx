import {
    AllProfiles,
    PersonalProfile,
    PrivateProfile,
    ProfessionalProfile,
} from '@/components/Profile';
import Link from 'next/link';

export default function Header() {
    return (
        <header>
            <h1>
                <PersonalProfile only>
                    <Link href="/">Vivelin.net</Link>
                </PersonalProfile>
                <ProfessionalProfile only>
                    <Link href="/">Laura Verdoes</Link>
                </ProfessionalProfile>
                <PrivateProfile only>
                    <Link href="/">Laura</Link>
                </PrivateProfile>
                <AllProfiles>
                    <Link href="/">Vivelin.net</Link>
                </AllProfiles>
            </h1>

            <nav>
                <menu>
                    <li>
                        <Link href="/pages/test">Test</Link>
                    </li>
                </menu>
            </nav>
        </header>
    );
}
