import { Callout } from '@/components/Callout';
import { RankText } from '@/components/RankText';
import { BlueskyNSFW, Socials } from '@/components/Social';
import Tag from '@/components/Tag';
import TagList from '@/components/TagList';
import { unprofessional } from '@/lib/profile';
import { IconAlertTriangle, IconInfoCircle } from '@tabler/icons-react';

export default async function KinksPage() {
    await unprofessional();

    return (
        <main>
            <Callout
                icon={<IconAlertTriangle />}
                title="Explicit content warning"
                className="f-rank"
            >
                <p>If you’re not at least 18 years old, you should leave.</p>
                <p>
                    If you’re here, you’ve likely seen my NSFW accounts or were browsing around my
                    website, and decided to click on this link. This page does not currently contain
                    explicit media, but does mention explicit, NSFW topics. You have been warned.
                </p>
            </Callout>

            <h1>Kinks & fetishes</h1>
            <p>I am an aromantic & asexual lesbian rope bunny and submissive.</p>
            <p>
                That first half might sound contradictory, especially in the context of this page,
                but I do not see kink as inherently sexual. I would enjoy being ‘casually’ tied up
                just as much as I would enjoy it in the bedroom or in a scene. In fact, intercourse
                and other sexual acts are soft/hard limits for me.
            </p>
            <Socials>
                <BlueskyNSFW />
            </Socials>

            <h2>Favorites</h2>
            <p>A scene wouldn’t feel complete without some of these.</p>
            <p>
                I call myself a <i>rope bunny</i>, but I love bondage regardless of the method used
                to achieve it: whether it’s rope, leather cuffs and straps, metal restraints, tape,
                or just being pinned down, I’ll be happy. I love the feeling of ropes being pulled
                taut, straps being tightened, and locks and claps clicking shut; I love the marks
                left behind by rope, leather cuffs, and latex.
            </p>
            <p>
                I’ve tried everything mentioned here, but I do not have a lot of experience, and
                have not explored my limits yet.
            </p>
            <TagList>
                <Tag name="Bondage" rank="S+" />
                <Tag name="Struggling/squirming" rank="S+" />
                <Tag name="Pain" rank="S+" />
                <Tag name="Nipple clamps" rank="S+" />
                <Tag name="Rope marks" rank="S+" />
                <Tag name="E-stim" rank="S" />
                <Tag name="Gags" rank="S" />
                <Tag name="Latex" rank="S" />
                <Tag name="Vacuum play" rank="S" />
                <Tag name="Vacbed" rank="S" />
                <Tag name="Vibrators" rank="S" />
            </TagList>

            <h2>I’d like to try…</h2>
            <p>
                I don’t have a lot of practical experience, so there are a lot of things I’m very
                curious about and would love to try, or explore more if I’ve only experienced it
                once or twice before.
            </p>
            <TagList>
                <Tag name="Overstimulation" rank="A" />
                <Tag name="Breathplay" rank="A" />
                <Tag name="Mummification" rank="A" />
                <Tag name="Sensory deprivation" rank="A" />
                <Tag name="Crotch rope" rank="A" />
                <Tag name="Suspension bondage" rank="A" />
                <Tag name="Predicament bondage" rank="A" />
                <Tag name="Violet wand" rank="A" />
                <Tag name="Abandonment play" rank="A" />
            </TagList>

            <h2>Miscellaneous</h2>
            <p>
                Kinks and fetishes I neither particularly like or dislike, or have mixed feelings
                about.
            </p>
            <TagList>
                <Tag name="Anal" rank="C">
                    I’ve tried butt plugs before and used to like it, but I’ve become very hesitant
                    to involve them again. I strongly dislike the lingering feeling they leave, but
                    I might still agree to it if done carefully or if I’m distracted with pain
                    elsewhere.
                </Tag>
            </TagList>

            <h2>Soft limits</h2>
            <p>
                These are things I’ve either tried and disliked, or have absolutely no desire to
                try. Please ask me before involving any of these.
            </p>
            <TagList>
                <Tag name="Performing sexual acts on women" rank="D">
                    I am asexual. I do not enjoy performing sexual acts, it would only make me feel
                    awkward and uncomfortable. It might be okay if I was physically forced to, and
                    only on women. See also below.
                </Tag>
            </TagList>

            <h2>Hard limits</h2>
            <p>
                Do not, under any circumstance, involve any of these things. These are
                non-negotiable.
            </p>
            <TagList>
                <Tag name="Lasting or permanent harm" rank="F" />
                <Tag name="Smoking" rank="F" />
                <Tag name="Drugs" rank="F" />
                <Tag name="Alcohol" rank="F" />
                <Tag name="Sexual acts with men" rank="F" />
                <Tag name="Sexual acts involving penises" rank="F" />
                <Tag name="Gender-/age-related degradation/humiliation" rank="F" />
                <Tag name="Breeding" rank="F" />
                <Tag name="Pregananant" rank="F" />
            </TagList>
        </main>
    );
}
