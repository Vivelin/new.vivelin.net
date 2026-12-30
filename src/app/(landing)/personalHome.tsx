import Image from 'next/image';
import Link from 'next/link';
import profile from './assets/profile/april-fei-512px.png';
import { Bandcamp, Bluesky, Discord, GitHub, Lastfm, Socials, Steam } from '@/components/Social';

export function PersonalHome() {
    return (
        <section className="title-card">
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
                    <p>
                        <Link href="about">Learn more about me</Link>
                    </p>
                </hgroup>
            </header>

            <Socials>
                <Bluesky />
                <Discord />
                <GitHub />
                <Steam />
                <Lastfm />
                <Bandcamp />
            </Socials>
        </section>
    );
}
