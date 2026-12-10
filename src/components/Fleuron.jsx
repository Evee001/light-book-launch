export default function Fleuron({ className = '' }) {
  return (
    <svg className={`fleuron ${className}`} width="96" height="14" viewBox="0 0 96 14" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M0 7h34M62 7h34" />
      <circle cx="38" cy="7" r="1.2" />
      <circle cx="58" cy="7" r="1.2" />
      <path d="M48 1.5 49.6 5.4 53.5 7 49.6 8.6 48 12.5 46.4 8.6 42.5 7 46.4 5.4Z" />
    </svg>
  )
}
