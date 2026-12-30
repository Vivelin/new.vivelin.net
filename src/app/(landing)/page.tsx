import { PersonalProfile, PrivateProfile, ProfessionalProfile } from '@/components/Profile';
import { PersonalHome } from './personalHome';
import { PrivateHome } from './privateHome';
import { ProfessionalHome } from './professionalHome';
import './landing.css';

export default function Home() {
    return (
        <main className="title-page">
            <PersonalProfile>
                <PersonalHome />
            </PersonalProfile>
            <PrivateProfile>
                <PrivateHome />
            </PrivateProfile>
            <ProfessionalProfile>
                <ProfessionalHome />
            </ProfessionalProfile>
        </main>
    );
}
