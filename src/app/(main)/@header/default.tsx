import {
    PersonalProfile,
    PrivateProfile,
    ProfessionalProfile,
    Unprofessional,
} from '@/components/Profile';
import Link from 'next/link';
import './header.css';

export default function Header() {
    return (
        <header className="page-header">
            <h1>
                <PersonalProfile>
                    <Link href="/">Vivelin</Link>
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
