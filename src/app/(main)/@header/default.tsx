import {
    PersonalProfile,
    PrivateProfile,
    ProfessionalProfile,
    Unprofessional,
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
                    <Link href="/">Touwkonijntje</Link>
                </PrivateProfile>
            </h1>

            <nav>
                <menu>
                    <li>
                        <Link href="/about">About</Link>
                    </li>
                    <li>
                        <Link href="/skills">Skills</Link>
                    </li>
                    <Unprofessional>
                        <li>
                            <Link href="/kink">Kink</Link>
                        </li>
                    </Unprofessional>
                    <li>
                        <Link href="/pages/test">Test</Link>
                    </li>
                </menu>
            </nav>
        </header>
    );
}
