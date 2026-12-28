import { Rank } from '@/lib/constants';
import {
    IconCheck,
    IconHeart,
    IconHeartBrokenFilled,
    IconHeartFilled,
    IconProps,
    IconStar,
    IconThumbDown,
    IconThumbUp,
} from '@tabler/icons-react';

interface RankIconProps extends IconProps {
    rank: Rank;
}

export function RankIcon({ rank, ...props }: RankIconProps) {
    switch (rank) {
        case 'S+':
            return <IconHeartFilled {...props} />;

        case 'S':
            return <IconHeart {...props} />;

        case 'A':
            return <IconStar {...props} />;

        case 'B':
            return <IconThumbUp {...props} />;

        case 'C':
            return <IconCheck {...props} />;

        case 'D':
            return <IconThumbDown {...props} />;

        case 'F':
            return <IconHeartBrokenFilled {...props} />;

        default:
            return null;
    }
}
