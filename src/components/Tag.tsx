import { cssRanks, Rank } from '@/lib/constants';
import { IconExternalLink } from '@tabler/icons-react';
import classNames from 'classnames';
import Link from 'next/link';
import './Tag.css';

interface TagProps {
    name: string;
    rank?: Rank;
    children?: React.ReactNode;
    href?: string;
}

export default function Tag({ name, rank, children, href }: TagProps) {
    const tag = classNames('tag', rank ? cssRanks[rank] : undefined);

    return children ? (
        <details name="tag" className="tag-container">
            <summary className={tag}>{name}</summary>
            {children}
        </details>
    ) : href ? (
        <Link className={tag} href={href}>
            {name}&nbsp;
            <IconExternalLink />
        </Link>
    ) : (
        <span className={tag}>{name}</span>
    );
}
