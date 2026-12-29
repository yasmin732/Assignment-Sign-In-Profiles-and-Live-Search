import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';
import { apiRequest } from '../auth/api';

export default function JoinButton({ communityId }: { communityId: string }) {
  const { user } = useAuth();
  const [joined, setJoined] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function join() {
    if (!user) { setError('Please sign in before joining this community.'); return; }
    setBusy(true); setError('');
    try {
      await apiRequest(`/communities/${encodeURIComponent(communityId)}/members`, {
        method: 'POST', body: JSON.stringify({ userId: user._id }),
      });
      setJoined(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not join this community.';
      if (/already|duplicate|11000|conflict/i.test(message)) setJoined(true);
      else setError(message);
    } finally { setBusy(false); }
  }

  return <div className="join-area">
    {user ? <button type="button" onClick={join} disabled={busy || joined}>{busy ? 'Joining…' : joined ? '✓ Joined' : 'Join community'}</button> : <Link className="button" to="/login">Sign in to join</Link>}
    {error && <p className="error" role="alert">{error}</p>}
  </div>;
}
