export default function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="w-full h-2.5 bg-[#D4CAC0] rounded-full overflow-hidden">
      <div
        className="h-full bg-[#1A1A1A] rounded-full transition-all duration-700"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
