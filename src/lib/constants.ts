export enum Profile {
    Personal = 'personal',
    Private = 'private',
    Professional = 'professional',
    All = 'all',
}

export const ranks = ['S+', 'S', 'A', 'B', 'C', 'D', 'F'] as const;

export type Rank = (typeof ranks)[number];

export const cssRanks: Record<Rank, string> = {
    'S+': 'sss-rank',
    S: 's-rank',
    A: 'a-rank',
    B: 'b-rank',
    C: 'c-rank',
    D: 'd-rank',
    F: 'f-rank',
};
