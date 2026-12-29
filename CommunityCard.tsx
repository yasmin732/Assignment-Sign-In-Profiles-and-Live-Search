import { Link } from 'react-router-dom';

export interface Community {
  _id: string;
  id?: string;
  name: string;
  slug?: string;
  description?: string;
  memberCount?: number;
  members?: number;
  type?: string;
  category?: string;
  location?: string;
}

export default function CommunityCard({ community }: { community: Community }) {
  const id = community._id ?? community.id ?? community.slug;
  return <article className="community-card">
    <div className="community-card__top"><span className="community-icon" aria-hidden="true">✳</span><span className="eyebrow">{community.category ?? community.type ?? 'Community'}</span></div>
    <h2><Link to={`/communities/${id}`}>{community.name}</Link></h2>
    <p>{community.description || 'A place to connect, learn and grow together.'}</p>
    <div className="community-card__footer"><small>{typeof community.memberCount === 'number' ? community.memberCount : typeof community.members === 'number' ? community.members : '—'} members</small><Link className="text-link" to={`/communities/${id}`}>Explore →</Link></div>
  </article>;
}
