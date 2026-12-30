import { unprofessional } from '@/lib/profile';
import profile from './assets/profile/april-ymkj-624px.png';
import Image from 'next/image';
import Link from 'next/link';
import { Bluesky, BlueskyNSFW, Discord, Socials } from '@/components/Social';

export async function PrivateHome() {
    await unprofessional();

    return (
        <section className="title-card">
            <header>
                <Image
                    className="profile-picture"
                    src={profile}
                    alt="A girl with short fluffy white hair and cat ears, dark gray skin, and green eyes. She is wearing a black latex catsuit and red ropework across both shoulders."
                    title="April, drawn by Yamakaji (@yamakajipixiv.bsky.social)"
                    loading="eager"
                    height={312}
                    width={312}
                />
                <hgroup>
                    <h1 className="title">
                        Touwkonijntje <span className="pronouns">she/her</span>
                    </h1>
                    <p className="subtitle">Aro/ace lesbian rope bunny</p>
                    <p>
                        <Link href="kink">See what I’m into</Link>
                    </p>
                </hgroup>
            </header>

            <Socials>
                <BlueskyNSFW />
                <Discord />
            </Socials>
        </section>
    );
}
