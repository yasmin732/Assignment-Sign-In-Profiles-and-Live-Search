import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AuthContext, type ProfileUpdate, type User } from './AuthContext';
import { apiRequest, unwrapUser } from './api';

function normalizeUser(raw: any): User | null {
  if (!raw || typeof raw !== 'object') return null;
  const id = raw._id ?? raw.id;
  if (!id) return null;
  const profile = raw.profile ?? {};
  return {
    ...raw,
    _id: String(id),
    id: String(id),
    name: raw.name ?? raw.fullName ?? [profile.firstName, profile.lastName].filter(Boolean).join(' '),
    email: raw.email ?? '',
    bio: raw.bio ?? profile.bio,
    location: raw.location ?? profile.location,
    skills: raw.skills ?? profile.skills ?? [],
    profile,
  } as User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshMe = useCallback(async () => {
    try {
      const result = await apiRequest<any>('/auth/me');
      setUser(normalizeUser(unwrapUser(result)));
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest<any>('/auth/me')
      .then((result) => { if (active) setUser(normalizeUser(unwrapUser(result))); })
      .catch(() => { if (active) setUser(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const result = await apiRequest<any>('/auth/login', {
      method: 'POST', body: JSON.stringify({ email: email.trim(), password }),
    });
    const loggedInUser = normalizeUser(unwrapUser(result));
    if (loggedInUser) setUser(loggedInUser);
    else await refreshMe();
    if (!loggedInUser) {
      // Session restore is authoritative; fail clearly if the server did not establish one.
      const check = await apiRequest<any>('/auth/me');
      const restored = normalizeUser(unwrapUser(check));
      if (!restored) throw new Error('Sign-in succeeded but no user session was returned. Check the API response.');
      setUser(restored);
    }
  }, [refreshMe]);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const result = await apiRequest<any>('/auth/register', {
      method: 'POST', body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
    });
    const registeredUser = normalizeUser(unwrapUser(result));
    if (registeredUser) setUser(registeredUser);
    else await login(email, password);
  }, [login]);

  const logout = useCallback(async () => {
    try { await apiRequest('/auth/logout', { method: 'POST' }); }
    finally { setUser(null); }
  }, []);

  const updateProfile = useCallback(async (data: ProfileUpdate) => {
    if (!user?._id) throw new Error('You must be signed in.');
    const result = await apiRequest<any>(`/users/${encodeURIComponent(user._id)}`, {
      method: 'PATCH', body: JSON.stringify(data),
    });
    const updated = normalizeUser(unwrapUser(result));
    if (updated) { setUser(updated); return updated; }
    const refreshed = normalizeUser(unwrapUser(await apiRequest<any>('/auth/me')));
    if (!refreshed) throw new Error('Profile saved, but the updated user could not be loaded.');
    setUser(refreshed);
    return refreshed;
  }, [user, refreshMe]);

  const value = useMemo(() => ({ user, loading, login, register, logout, refreshMe, updateProfile }),
    [user, loading, login, register, logout, refreshMe, updateProfile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
