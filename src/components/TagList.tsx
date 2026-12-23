import { ReactNode } from 'react';
import './TagList.css';

interface TagListProps {
    name?: string;
    children: ReactNode;
}

export default function TagList({ name, children }: TagListProps) {
    return (
        <section className="tag-list">
            {name && <h2>{name}</h2>}
            <div className="tags">{children}</div>
        </section>
    );
}
