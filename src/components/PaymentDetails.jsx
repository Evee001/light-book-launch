import { purchase } from '../config.js'

// "Get your copy" box with a button to the Selar purchase page (purchase.link in src/config.js).
export default function PaymentDetails({ compact = false }) {
  return (
    <div className={`pay ${compact ? 'pay--compact' : ''}`}>
      {!compact && <p className="pay__title">Get your copy · <strong>{purchase.price}</strong></p>}
      <a className="btn btn-gold" href={purchase.link} target="_blank" rel="noopener">Buy LIGHT on Selar</a>
      {!compact && <p className="pay__note">{purchase.note}</p>}
    </div>
  )
}
