import { GitHub, LinkedIn, Socials } from '@/components/Social';
import Link from 'next/link';

export function ProfessionalHome() {
    return (
        <section className="title-card">
            <header>
                <hgroup>
                    <h1 className="title">
                        Laura Verdoes <span className="pronouns">she/her</span>
                    </h1>
                    <p className="subtitle">Senior Software Engineer · .NET · React · UX/UI</p>
                    <p>
                        <Link href="skills">
                            See what I can do with 20 years of professional experience
                        </Link>
                    </p>
                </hgroup>
            </header>
            <Socials>
                <GitHub />
                <LinkedIn />
            </Socials>
        </section>
    );
}
