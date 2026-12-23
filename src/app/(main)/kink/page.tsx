import { unprofessional } from '@/lib/profile';

export default async function KinksPage() {
    await unprofessional();

    return (
        <article>
            <h1>Kinks</h1>
            {/* Kinks etc. go here */}
        </article>
    );
}
