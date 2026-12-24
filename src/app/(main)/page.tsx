import {
    PersonalProfile,
    PrivateProfile,
    ProfessionalProfile,
} from '@/components/Profile';
import { PersonalHome } from './personalHome';
import { PrivateHome } from './privateHome';
import { ProfessionalHome } from './professionalHome';

export default function Home() {
    return (
        <main>
            <PersonalProfile>
                <PersonalHome />
            </PersonalProfile>
            <ProfessionalProfile only>
                <ProfessionalHome />
            </ProfessionalProfile>
            <PrivateProfile only>
                <PrivateHome />
            </PrivateProfile>
        </main>
    );
}
