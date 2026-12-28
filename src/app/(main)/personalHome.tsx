import Image from 'next/image';
import profile from './assets/profile/april-fei-512px.png';

export function PersonalHome() {
    return (
        <section className="title-page">
            <header>
                <Image
                    className="profile-picture"
                    src={profile}
                    alt="A girl with short fluffy white hair and cat ears, dark gray skin, green eyes and wearing a cat bell collar, lit by various colors."
                    title="April, drawn by Fei Hsiao (@pienappo)"
                    loading="eager"
                    height={256}
                    width={256}
                />
                <hgroup>
                    <h1 className="title">
                        Vivelin <span className="pronouns">she/her</span>
                    </h1>
                    <p className="subtitle">Nothing to see here, please move along.</p>
                </hgroup>
            </header>
        </section>
    );
}
