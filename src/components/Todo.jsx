// Renders placeholder text in a clearly marked style so missing details are easy to spot.
export default function Todo({ children }) {
  const text = String(children ?? '')
  if (!text.startsWith('TODO')) return children
  return <span className="todo" title="Placeholder — details to be confirmed">{text.replace(/^TODO:?\s*/, '') || 'To be confirmed'}</span>
}
