import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import JoinButton from '../components/JoinButton';
import type { Community } from '../components/CommunityCard';
import { apiRequest } from '../auth/api';

export default function CommunityPage() {
  const { id = '' } = useParams<{ id: string }>();
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError('');
    apiRequest<any>(`/communities/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then((result) => { if (!controller.signal.aborted) setCommunity(result?.community ?? result?.data?.community ?? result?.data ?? result); })
      .catch((err) => { if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'Unable to load community.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);

  if (loading) return <main className="page"><p className="status">Loading community…</p></main>;
  if (error || !community) return <main className="page"><h1>Community not found</h1><p className="error">{error || 'This community may have been removed.'}</p><Link to="/communities">Back to communities</Link></main>;
  return <main className="page detail-page"><Link className="back-link" to="/communities">← All communities</Link><span className="eyebrow">{community.category ?? community.type ?? 'Community'}</span><h1>{community.name}</h1><p className="detail-description">{community.description}</p><JoinButton communityId={community._id ?? community.id ?? id} /><section className="detail-panel"><h2>About this community</h2><p>Meet people with shared interests, exchange ideas, ask questions, and work towards common goals.</p></section></main>;
}
