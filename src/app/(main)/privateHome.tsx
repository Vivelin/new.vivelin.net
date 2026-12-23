import { unprofessional } from '@/lib/profile';

export async function PrivateHome() {
    await unprofessional();

    return (
        <article>
            <header>
                <hgroup>
                    <h1 className="title">Laura</h1>
                    <p className="subtitle">Aro/ace lesbian rope bunny</p>
                </hgroup>
            </header>
        </article>
    );
}
