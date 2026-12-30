'use client';

import { Random } from './Random';

interface TimeProps {
    dateTime: Temporal.ZonedDateTime;
    locale?: Intl.LocalesArgument;
}

/**
 * Renders the time using the client's locale settings.
 */
export function PlainTime({ dateTime, locale = undefined }: TimeProps) {
    const format = {
        timeStyle: 'medium',
    } satisfies Intl.DateTimeFormatOptions;

    return <>{dateTime.toLocaleString(locale, format)}</>;
}

/** Renders the time as hexadecimal time, e.g.  */
export function HexTime({ dateTime, locale }: TimeProps) {
    const startOfDay = dateTime.withPlainTime('00:00:00');
    const time = dateTime.since(startOfDay).abs();
    const hexTime = time.total('seconds') / 65536;

    return (
        <time
            dateTime={dateTime.toString({ timeZoneName: 'never', offset: 'auto' })}
            title={dateTime.toLocaleString(locale, { timeStyle: 'long' })}
        >
            {hexTime.toString(16).slice(1, 6)}
        </time>
    );
}
