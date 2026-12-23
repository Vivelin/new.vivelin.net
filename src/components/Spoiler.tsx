'use client';
import classNames from 'classnames';
import {
    KeyboardEvent,
    MouseEvent,
    UIEvent,
    useCallback,
    useState,
} from 'react';
import './Spoiler.css';

interface SpoilerProps {
    reason?: string;
    defaultVisible?: boolean;
    children: React.ReactNode;
}

/**
 * Renders an inline spoiler.
 */
export default function Spoiler({
    reason = 'Spoiler',
    defaultVisible = false,
    children,
}: SpoilerProps) {
    const [visible, setVisible] = useState(defaultVisible);

    const onInteract = useCallback((_: UIEvent<HTMLSpanElement>) => {
        setVisible((x) => !x);
    }, []);

    const onClick = useCallback(
        (event: MouseEvent<HTMLSpanElement>) => {
            onInteract(event);
        },
        [onInteract],
    );

    const onKeyUp = useCallback(
        (event: KeyboardEvent<HTMLSpanElement>) => {
            if (event.key === 'Enter') {
                onInteract(event);
            }
        },
        [onInteract],
    );

    const className = classNames('spoiler', {
        visible: visible,
    });

    return (
        // biome-ignore lint/a11y/useSemanticElements: button doesn't behave the same as span
        <span
            className={className}
            title={reason}
            role="button"
            onClick={onClick}
            onKeyUp={onKeyUp}
            tabIndex={0}
        >
            {children}
        </span>
    );
}
