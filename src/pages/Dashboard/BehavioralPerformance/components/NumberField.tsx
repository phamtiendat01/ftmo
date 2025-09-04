export default function NumberField({ label, value, onChange, step = 1 }: { label: string; value: number; onChange: (n: number) => void; step?: number }) {
    return (
      <label className="flex flex-col gap-1" style={{ display: 'flex' }}>
        <span className="text-gray-700">{label}</span>
        <input type="number" step={step} className="rounded-md border border-gray-300 px-3 py-2 w-full" value={value} onChange={(e) => onChange(parseFloat(e.target.value || '0'))} />
      </label>
    );
}