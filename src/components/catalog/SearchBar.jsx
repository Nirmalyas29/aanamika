export default function SearchBar({ value, onChange }) {
  return (
    <div>
      <label htmlFor="q" className="sr-only">Search the collection</label>
      <input
        id="q" type="search" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, motif or colour, e.g. “indigo saree”"
        className="field"
      />
    </div>
  );
}
