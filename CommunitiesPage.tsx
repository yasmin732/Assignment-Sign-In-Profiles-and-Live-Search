import { useEffect, useState } from 'react';
import CommunityCard, { type Community } from '../components/CommunityCard';
import SearchForm from '../components/SearchForm';
import { useDebounce } from '../hooks/useDebounce';
import { apiRequest } from '../auth/api';

function unwrapCommunities(result: any): Community[] {
  const value = result?.communities ?? result?.data?.communities ?? result?.data ?? result;
  return Array.isArray(value) ? value : [];
}

export default function CommunitiesPage() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 350);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams();
        if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
        const query = params.toString();
        const result = await apiRequest<any>(`/communities${query ? `?${query}` : ''}`, { signal: controller.signal });
        if (!controller.signal.aborted) setCommunities(unwrapCommunities(result));
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'Unable to load communities.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [debouncedSearch]);

  return <main className="page">
    <section className="hero-panel">
      <span className="eyebrow">Find your people</span>
      <h1>Belong to something bigger.</h1>
      <p>Discover communities, share what you know, and grow with people who care about the same things.</p>
      <SearchForm value={search} onChange={setSearch} />
    </section>
    <section className="communities-section">
      <div className="section-heading"><div><span className="eyebrow">Explore</span><h2>Discover communities</h2></div><span className="result-count">{communities.length} found</span></div>
      {loading && <p className="status">Loading communities…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && communities.length === 0 && <div className="empty-state"><h3>No communities found</h3><p>Try another name, topic, or location.</p></div>}
      <div className="community-grid">{communities.map((community) => <CommunityCard key={community._id} community={community} />)}</div>
    </section>
  </main>;
}
