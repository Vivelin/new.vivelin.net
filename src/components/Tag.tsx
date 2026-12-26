import { cssRanks, Rank } from '@/lib/constants';
import { IconExternalLink, ReactNode } from '@tabler/icons-react';
import classNames from 'classnames';
import Link from 'next/link';
import './Tag.css';

interface TagProps {
    name: string;
    rank?: Rank;
    children?: ReactNode;
    href?: string;
    rel?: string;
    icon?: ReactNode;
}

export default function Tag({ name, rank, children, href, rel, icon }: TagProps) {
    const tag = classNames('tag', rank ? cssRanks[rank] : undefined);

    return children ? (
        <details name="tag" className="tag-container">
            <summary className={tag}>
                {icon && <>{icon}&nbsp;</>}
                <span className="tag-text">{name}</span>
            </summary>
            {children}
        </details>
    ) : href ? (
        <Link className={tag} href={href} rel={rel}>
            {icon && <>{icon}&nbsp;</>}
            <span className="tag-text">{name}</span>&nbsp;
            <IconExternalLink />
        </Link>
    ) : (
        <span className={tag}>
            {icon && <>{icon}&nbsp;</>}
            <span className="tag-text">{name}</span>
        </span>
    );
}
