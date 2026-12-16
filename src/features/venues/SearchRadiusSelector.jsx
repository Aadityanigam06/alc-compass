const radiusOptions = [
  { value: 5000, label: "5 km" },
  { value: 10000, label: "10 km" },
  { value: 15000, label: "15 km" }
];

export default function SearchRadiusSelector({ value, onChange, disabled = false }) {
  return (
    <label className="flex items-center gap-2 text-xs text-stone-500">
      <span>Within</span>
      <select
        className="rounded-lg border border-white/10 bg-[#141b20] px-2 py-1.5 text-xs text-stone-200 outline-none focus:border-emerald-300/50"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        disabled={disabled}
        aria-label="Search radius"
      >
        {radiusOptions.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
