import { Profile } from '@/lib/constants';
import { headers } from 'next/headers';
import { isDev } from './env';
import { notFound, redirect } from 'next/navigation';

/**
 * Determines the currently active profile.
 *
 * Profile is determined by server configuration through the PROFILE environment variable and
 * request host. If no profiles match, production builds will throw a 404 error.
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

    if (isDev()) return Profile.All;

    notFound();
}

/**
 * Marks a server page or component as 'unprofessional', throwing a 404 if visited under the professional profile.
 */
export async function unprofessional() {
    const profile = await getProfile();
    if (profile === Profile.Professional) {
        notFound();
    }
}
