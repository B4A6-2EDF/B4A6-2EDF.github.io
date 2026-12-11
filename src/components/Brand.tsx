export default function Brand({ className = '' }: { className?: string }) {
  return (
    <span className={`brand ${className}`}>
      <span className="brand-mark" aria-hidden="true">
        H
      </span>
      <span className="brand-word">HOOKLINE</span>
      <sup className="brand-reg" aria-hidden="true">
        ®
      </sup>
    </span>
  )
}
