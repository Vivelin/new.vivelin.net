'use client';

interface TimeProps {
    dateTime: Temporal.ZonedDateTime;
    locale?: Intl.LocalesArgument;
}

export function PlainTime({ dateTime, locale = undefined }: TimeProps) {
    const format = {
        timeStyle: 'medium',
    } satisfies Intl.DateTimeFormatOptions;

    return <>{dateTime.toLocaleString(locale, format)}</>;
}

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
