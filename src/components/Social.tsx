import {
    IconBrandBandcamp,
    IconBrandBluesky,
    IconBrandDiscordFilled,
    IconBrandGithubFilled,
    IconBrandLastfm,
    IconBrandLinkedinFilled,
    IconBrandSteamFilled,
    IconExternalLink,
} from '@tabler/icons-react';
import classNames from 'classnames';
import { ReactNode } from 'react';
import { IconInfiniteBacklog } from './IconInfiniteBacklog';
import './Social.css';

interface SocialProps {
    platform: string;
    name: string;
    href: string;
    icon?: ReactNode;
    className?: string;
}

export function Social({ href, platform, name, icon, className }: SocialProps) {
    return (
        <article className={classNames('social-link', className)}>
            <a href={href} rel="me external" target="_blank">
                {icon ?? <IconExternalLink />}
                <div className="details">
                    <div className="platform">{platform}</div>
                    <div className="handle">{name}</div>
                </div>
            </a>
        </article>
    );
}

export function Socials({ children }: { children: ReactNode }) {
    return <section className="socials">{children}</section>;
}

export function Bluesky() {
    return (
        <Social
            href="https://bsky.app/profile/vivelin.net"
            platform="Bluesky"
            name="@vivelin.net"
            icon={<IconBrandBluesky />}
            className="bluesky"
        />
    );
}

export function BlueskyNSFW() {
    return (
        <Social
            href="https://bsky.app/profile/touwkonijntje.nl"
            platform="Bluesky"
            name="@touwkonijntje.nl"
            icon={<IconBrandBluesky />}
            className="bluesky"
        />
    );
}

export function GitHub() {
    return (
        <Social
            href="https://github.com/Vivelin"
            platform="GitHub"
            name="Vivelin"
            icon={<IconBrandGithubFilled />}
            className="github"
        />
    );
}

export function Steam() {
    return (
        <Social
            href="https://steamcommunity.com/id/vivelin"
            platform="Steam"
            name="Vivelin"
            icon={<IconBrandSteamFilled />}
            className="steam"
        />
    );
}

export function Discord() {
    return (
        <Social
            href="https://discordapp.com/users/85644532934266880"
            platform="Discord"
            name="vivelin"
            icon={<IconBrandDiscordFilled />}
            className="discord"
        />
    );
}

export function Lastfm() {
    return (
        <Social
            href="https://www.last.fm/user/Vivelin"
            platform="Last.fm"
            name="Vivelin"
            icon={<IconBrandLastfm />}
            className="lastfm"
        />
    );
}

export function Bandcamp() {
    return (
        <Social
            href="https://bandcamp.com/vivelin"
            platform="Bandcamp"
            name="Vivelin"
            icon={<IconBrandBandcamp />}
            className="bandcamp"
        />
    );
}

export function InfiniteBacklog() {
    return (
        <Social
            href="https://infinitebacklog.net/users/vivelin"
            platform="Infinite Backlog"
            name="Vivelin"
            icon={<IconInfiniteBacklog />}
            className="infinite-backlog"
        />
    );
}

export function FFXIV() {
    return (
        <Social
            href="https://eu.finalfantasyxiv.com/lodestone/character/31696093/"
            platform="Final Fantasy XIV"
            name="April Reaupe (Spriggan, Chaos)"
            className="ffxiv"
        />
    );
}

export function LinkedIn() {
    return (
        <Social
            href="https://www.linkedin.com/in/laura-verdoes/"
            platform="LinkedIn"
            name="Laura Verdoes"
            className="linkedin"
            icon={<IconBrandLinkedinFilled />}
        />
    );
}
