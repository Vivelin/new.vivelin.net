import { Profile } from '@/lib/constants';
import { headers } from 'next/headers';
import { isDev } from './env';

/**
 * Determines the currently active profile.
 *
 * Profile is determined by server configuration through the PROFILE environment variable and request host.
 */
export async function getProfile(): Promise<Profile> {
    if (typeof process.env.PROFILE === 'string') {
        switch (process.env.PROFILE) {
            case 'personal':
                return Profile.Personal;
            case 'private':
                return Profile.Private;
            case 'professional':
                return Profile.Professional;
            case 'all':
                return Profile.All;
        }
    }

    const { get } = await headers();
    const host = get('x-forwarded-host') ?? get('host');
    switch (host) {
        case 'vivelin.net':
            return Profile.Personal;
        case 'touwkonijntje.nl':
            return Profile.Private;
        case 'lauraverdoes.nl':
            return Profile.Professional;
    }

    return isDev() ? Profile.All : Profile.None;
}
