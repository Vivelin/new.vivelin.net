import { Children, memo, ReactNode, useEffect, useEffectEvent, useMemo, useState } from 'react';

interface RandomProps {
    children: ReactNode | ReactNode[];
}

/**
 * Renders a single child node, selected at random.
 */
export function Random({ children }: RandomProps) {
    const count = Children.count(children);

    // eslint-disable-next-line react-hooks/purity
    const roll = useMemo(() => Math.floor(Math.random() * count), [count]);

    return Children.map(children, (child, index) => (index === roll ? child : undefined))?.find(
        (child) => child,
    );
}
