export default function LegendBlock({ className, label }: { className: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-16 h-12 rounded-xl ${className}`} />
      <p>{label}</p>
    </div>
  )
}
