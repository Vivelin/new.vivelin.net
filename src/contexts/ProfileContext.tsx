'use client';
import { Profile } from '@/lib/constants';
import { createContext, ReactNode, useContext } from 'react';

const ProfileContext = createContext<Profile>(Profile.Personal);

export function ProfileProvider({
    profile,
    children,
}: {
    profile: Profile;
    children: ReactNode;
}) {
    return (
        <ProfileContext.Provider value={profile}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfile() {
    return useContext(ProfileContext);
}
