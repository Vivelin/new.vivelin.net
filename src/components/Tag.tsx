import Link from 'next/link';
import './Tag.css';
import { IconExternalLink } from '@tabler/icons-react';

interface TagProps {
    name: string;
    children?: React.ReactNode;
    href?: string;
}

export default function Tag({ name, children, href }: TagProps) {
    return children ? (
        <details name="tag" className="tag-container">
            <summary className="tag">{name}</summary>
            {children}
        </details>
    ) : href ? (
        <Link className="tag" href={href}>
            {name}&nbsp;
            <IconExternalLink />
        </Link>
    ) : (
        <span className="tag">{name}</span>
    );
}
