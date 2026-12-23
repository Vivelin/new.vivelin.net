interface SocialProps {
    href: string;
    platform: string;
    name: string;
}

export function Social({ href, platform, name }: SocialProps) {
    return (
        <article className="social-link">
            <a href={href} rel="me external">
                {platform}: {name}
            </a>
        </article>
    );
}
