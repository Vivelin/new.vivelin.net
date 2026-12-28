import { PersonalProfile, PrivateProfile, ProfessionalProfile } from '@/components/Profile';
import { PersonalHome } from './personalHome';
import { PrivateHome } from './privateHome';
import { ProfessionalHome } from './professionalHome';
import './title.css';

export default function Home() {
    return (
        <main>
            <PersonalProfile>
                <PersonalHome />
            </PersonalProfile>
            <ProfessionalProfile>
                <ProfessionalHome />
            </ProfessionalProfile>
            <PrivateProfile>
                <PrivateHome />
            </PrivateProfile>
        </main>
    );
}
