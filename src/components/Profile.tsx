import { Profile } from '@/lib/constants';
import { getProfile } from '@/lib/profile';
import { ReactNode } from 'react';

interface ShowProfileProps {
    /** The profile for which to allow rendering. */
    profile?: Profile;

    /** The profile for which to disallow rendering. */
    not?: Profile;

    /** The contents to render if {@link profile} is the active profile. */
    children: ReactNode;

    /** true to render only for {@link profile}, false to also render when all profiles are active. The default value is false. */
    only?: boolean;
}

/**
 * Renders its children only if the specified profile is active.
 */
export async function ShowProfile({
    profile,
    not,
    children,
    only = false,
}: ShowProfileProps) {
    if (!profile && !not) {
        throw new Error(
            '<ShowProfile> requires at least one of the `profile` or `not` props.',
        );
    }

    const current = await getProfile();
    if (not && current === not) return null;
    if (only && current === Profile.All) return null;
    if (profile && profile !== current && current !== Profile.All) return null;

    return <>{children}</>;
}

/**
 * Renders its children only if the personal profile is active.
 */
export function PersonalProfile({
    children,
    ...props
}: Omit<ShowProfileProps, 'profile'>) {
    return (
        <ShowProfile profile={Profile.Personal} {...props}>
            {children}
        </ShowProfile>
    );
}

/**
 * Renders its children only if the private profile is active.
 */
export function PrivateProfile({
    children,
    ...props
}: Omit<ShowProfileProps, 'profile'>) {
    return (
        <ShowProfile profile={Profile.Private} {...props}>
            {children}
        </ShowProfile>
    );
}

/** Renders its children only if the professional profile is active. */
export function ProfessionalProfile({
    children,
    ...props
}: Omit<ShowProfileProps, 'profile'>) {
    return (
        <ShowProfile profile={Profile.Professional} {...props}>
            {children}
        </ShowProfile>
    );
}

/** Renders its children only if all profiles are active. */
export function AllProfiles({
    children,
    ...props
}: Omit<ShowProfileProps, 'profile' | 'only'>) {
    return (
        <ShowProfile profile={Profile.All} {...props}>
            {children}
        </ShowProfile>
    );
}

/** Renders its children only if the professional profile is not active. */
export function Unprofessional({ children }: { children: ReactNode }) {
    return <ShowProfile not={Profile.Professional}>{children}</ShowProfile>;
}
