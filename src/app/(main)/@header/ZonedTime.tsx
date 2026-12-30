import { Random } from '@/components/Random';
import { HexTime, PlainTime } from '@/components/Time';
import './ZonedTime.css';

interface ZonedTimeProps {
    instant: Temporal.Instant;
}

interface TimeZoneDifferenceProps {
    instant: Temporal.Instant;
    serverTime: Temporal.ZonedDateTime;
}

const myTZ = 'Europe/Amsterdam';

function TimeZoneDifference({ instant, serverTime }: TimeZoneDifferenceProps) {
    const localTimeZone = Temporal.Now.zonedDateTimeISO();
    const localTime = instant.toZonedDateTimeISO(localTimeZone);

    const difference = localTime.toPlainDateTime().until(serverTime.toPlainDateTime());

    const format = {
        style: 'narrow',
        hoursDisplay: 'always',
        minutesDisplay: 'auto',
    } satisfies Intl.DurationFormatOptions;

    return difference.blank ? undefined : (
        <span className="tz-difference">
            {difference.abs().toLocaleString(undefined, format)}
            {difference.sign > 0 ? ' ahead' : ' behind'}
        </span>
    );
}

export function ZonedTime({ instant }: ZonedTimeProps) {
    const myTime = instant.toZonedDateTimeISO(myTZ);

    return (
        <span className="zoned-time">
            <b className="my-time">
                <Random>
                    <PlainTime dateTime={myTime} />
                    <HexTime dateTime={myTime} />
                </Random>
            </b>
            <TimeZoneDifference instant={instant} serverTime={myTime} />
        </span>
    );
}
