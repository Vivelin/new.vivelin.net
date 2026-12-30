import { useEffect, useEffectEvent } from 'react';

/**
 * Registers a callback to be invoked on a fixed interval.
 * @param timeout The delay in milliseconds between each invocation of the callback.
 * @param callback The function to invoke on an interval.
 */
export function useInterval(timeout: number, callback: () => void) {
    const onInterval = useEffectEvent(() => callback());

    useEffect(() => {
        const id = window.setInterval(() => onInterval(), timeout);

        return () => window.clearInterval(id);
    }, [timeout]);
}
