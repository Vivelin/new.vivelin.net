import { ReactNode } from 'react';
import './TagList.css';

interface TagListProps {
    name?: string;
    children: ReactNode;
}

export default function TagList({ name, children }: TagListProps) {
    return name ? (
        <section className="tag-list">
            <h2>{name}</h2>
            <div className="tags">{children}</div>
        </section>
    ) : (
        <div className="tags">{children}</div>
    );
}
