import { cssRanks, Rank } from '@/lib/constants';
import { ReactNode } from 'react';
import { RankIcon } from './RankIcon';
import './RankText.css';
import classNames from 'classnames';

interface RankTextProps {
    rank: Rank;
    noIcon?: boolean;
    children: ReactNode;
}

export function RankText({ rank, children, noIcon = false }: RankTextProps) {
    const className = classNames('rank-text', cssRanks[rank]);
    return (
        <b className={className}>
            {!noIcon && <RankIcon rank={rank} />} {children}
        </b>
    );
}
