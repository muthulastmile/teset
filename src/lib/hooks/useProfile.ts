import { useState } from 'react';

interface Profile {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  notifications: {
    email: boolean;
    push: boolean;
  };
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile>({
    name: 'Doudu',
    email: 'mailtoduhan@gmail.com',
    notifications: {
      email: true,
      push: true,
    },
  });

  const updateProfile = async (data: Partial<Profile>) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setProfile(prev => ({ ...prev, ...data }));
  };

  return {
    profile,
    updateProfile,
  };
}