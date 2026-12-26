import classNames from 'classnames';
import { ReactNode } from 'react';
import './Callout.css';

interface CalloutProps {
    title?: string;
    icon?: ReactNode;
    children: ReactNode;
    className?: string;
}

export function Callout({ title, icon, children, className }: CalloutProps) {
    return (
        <aside className={classNames('callout', className)}>
            {icon}
            <div className="callout-content">
                {title && <h4 className={className}>{title}</h4>}
                {children}
            </div>
        </aside>
    );
}
