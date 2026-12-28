import { Unprofessional } from '@/components/Profile';
import Spoiler from '@/components/Spoiler';
import Tag from '@/components/Tag';
import TagList from '@/components/TagList';
import Link from 'next/link';
import {
    Bandcamp,
    Bluesky,
    Discord,
    FFXIV,
    GitHub,
    InfiniteBacklog,
    Lastfm,
    Social,
    Socials,
    Steam,
} from './Social';

export default function AboutPage() {
    return (
        <main>
            <Socials>
                <Bluesky />
                <Discord />
                <GitHub />
            </Socials>
            <h1>About me</h1>
            <p>
                My name is Laura and go by she/her. Online, I am known as Vivelin (
                <span className="ipa">/ˈvɪvəlɪn/</span>, or <i>Viv</i> for short).
            </p>
            <p>
                You might know me as the original developer of the{' '}
                <a href="https://github.com/TheTrackerCouncil/SMZ3Randomizer" rel="external">
                    SMZ3 Cas’ Randomizer
                </a>
                , a fork of the original{' '}
                <a href="https://samus.link/" rel="external noreferrer nofollow">
                    Super Metroid and A Link to the Past Crossover Randomizer
                </a>
                . Its goal was to make it more approachable and accessible, but quickly grew with
                additional features and content developed by the community. I no longer work on it
                myself, but some fellow developers from the community keep maintaining the project.
                For more information, see{' '}
                <a href="https://github.com/TheTrackerCouncil/SMZ3Randomizer" rel="external">
                    SMZ3 Cas’ Randomizer on GitHub
                </a>
                .
            </p>
            <p>
                I am also an experienced software engineer with close to 20 years of professional
                experience in programming.{' '}
                <Link href="/skills">Learn more about my professional skills.</Link>
            </p>
            <Unprofessional>
                <p>
                    If you’re 18+ and you <em>really</em> want to get to know me, you can{' '}
                    <Link href="/kink">read about my kinks</Link> (there’s no explicit imagery).
                </p>
            </Unprofessional>

            <section>
                <h2>Video games</h2>
                <Socials>
                    <Steam />
                    <InfiniteBacklog />
                    <FFXIV />
                </Socials>
                <TagList>
                    <Tag name="Exploration" rank="S+">
                        <p>
                            I love exploring in games; in <cite>Guild Wars 2</cite>, for example, I
                            got 100% map completion even when the PvP areas were still part of it.
                            Completion is only a small part of it, though. In{' '}
                            <cite>Arknights: Endfield</cite>, I love walking around Wuling just to
                            take in the scenery.
                        </p>
                    </Tag>
                    <Tag name="Immersion" rank="S+" />
                    <Tag name="Female protagonist" rank="S" />
                    <Tag name="Social RPG" rank="S" />
                    <Tag name="Metroidbrainia" rank="S" />
                    <Tag name="Metroidvania" rank="A" />
                </TagList>
            </section>

            <section>
                <h2>Music</h2>
                <Socials>
                    <Lastfm />
                    <Bandcamp />
                </Socials>
                <TagList>
                    <Tag name="Blue Prince OST" rank="S+" />
                    <Tag name="Carpenter Brut" rank="S" />
                    <Tag name="Danny Baranowksy" rank="S" />
                    <Tag name="Video game music" rank="S" />
                    <Tag name="Darksynth" rank="S" />
                    <Tag name="Synthwave" rank="A" />
                    <Tag name="Electronic" rank="A" />
                </TagList>
            </section>
        </main>
    );
}
