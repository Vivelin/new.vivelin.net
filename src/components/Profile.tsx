import { Profile } from '@/lib/constants';
import { getProfile } from '@/lib/profile';
import { ReactNode } from 'react';

interface ShowProfileProps {
    /** The profile for which to allow rendering. */
    profile: Profile;

    /** The contents to render if {@link profile} is the active profile. */
    children: ReactNode;
}

/**
 * Renders its children only if the specified profile is active.
 */
export async function ShowProfile({ profile, children }: ShowProfileProps) {
    const current = await getProfile();

    return profile === current || current === Profile.All ? (
        <>{children}</>
    ) : null;
}

/**
 * Renders its children only if the personal profile is active.
 */
export function PersonalProfile({
    children,
}: Omit<ShowProfileProps, 'profile'>) {
    return <ShowProfile profile={Profile.Personal}>{children}</ShowProfile>;
}

/**
 * Renders its children only if the private profile is active.
 */
export function PrivateProfile({
    children,
}: Omit<ShowProfileProps, 'profile'>) {
    return <ShowProfile profile={Profile.Private}>{children}</ShowProfile>;
}

/** Renders its children only if the professional profile is active. */
export function ProfessionalProfile({
    children,
}: Omit<ShowProfileProps, 'profile'>) {
    return <ShowProfile profile={Profile.Professional}>{children}</ShowProfile>;
}

/** Renders its children only if all profiles are active. */
export function AllProfiles({ children }: Omit<ShowProfileProps, 'profile'>) {
    return <ShowProfile profile={Profile.All}>{children}</ShowProfile>;
}

/** Renders its children only if no profiles are active. */
export function NoProfile({ children }: Omit<ShowProfileProps, 'profile'>) {
    return <ShowProfile profile={Profile.None}>{children}</ShowProfile>;
}
