'use client';

import { useInterval } from '@/hooks/useInterval';
import { use, useState } from 'react';
import { browser } from 'react-dom';
import { ZonedTime } from './ZonedTime';

export function HeaderWidget() {
    use(browser());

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
