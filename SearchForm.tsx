interface SearchFormProps { value: string; onChange: (value: string) => void }
export default function SearchForm({ value, onChange }: SearchFormProps) {
  return <div className="search-form" role="search"><label className="sr-only" htmlFor="community-search">Search communities</label><input id="community-search" type="search" placeholder="Search by name, topic, or location…" value={value} onChange={(event) => onChange(event.target.value)} /><span className="search-hint">Results update as you type</span></div>;
}
