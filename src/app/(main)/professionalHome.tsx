import Link from 'next/link';

export function ProfessionalHome() {
    return (
        <section className="title-page">
            <header>
                <hgroup>
                    <h1 className="title">
                        Laura Verdoes <span className="pronouns">she/her</span>
                    </h1>
                    <p className="subtitle">Senior Software Engineer · .NET · React · UX/UI</p>
                    <p>
                        <Link href="skills">
                            See what skills I’ve picked up in the past 20 years
                        </Link>
                    </p>
                </hgroup>
            </header>
        </section>
    );
}
