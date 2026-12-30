'use client';

import { useInterval } from '@/hooks/useInterval';
import { useState } from 'react';
import { ZonedTime } from './ZonedTime';

export function HeaderWidget() {
    const [time, setTime] = useState<Temporal.Instant>(Temporal.Now.instant());
    useInterval(1000, () => {
        setTime(Temporal.Now.instant());
    });

    return (
        <div className="widget">
            <ZonedTime instant={time} />
        </div>
    );
}
