const radiusOptions = [
  { value: 5000, label: "5 km" },
  { value: 10000, label: "10 km" },
  { value: 15000, label: "15 km" }
];

export default function SearchRadiusSelector({ value, onChange, disabled = false }) {
  return (
    <label className="radius-label">
      <span className="radius-label-text">Exploration radius</span>
      <select
        className="radius-select rounded-lg px-2 py-1.5 text-xs outline-none"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        disabled={disabled}
        aria-label="Exploration radius"
      >
        {radiusOptions.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
