import { useState } from 'react'
import { sponsorship, contact } from '../config.js'
import SectionHead from './SectionHead.jsx'

export default function Sponsorship({ tone = 'blush' }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sponsorship.accountNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <section className={`section section--${tone}`} id="sponsorship">
      <div className="container narrow">
        <SectionHead kicker="Partner with us" title="Sponsorship" />
        <p className="lede text-center reveal">
          Help us put LIGHT into the hands of more young people. If you would like to sponsor or support the launch,
          you can give through the account below.
        </p>
        <div className="pay sponsor reveal">
          <dl className="pay__rows">
            <div><dt>Bank</dt><dd>{sponsorship.bankName}</dd></div>
            <div><dt>Account name</dt><dd>{sponsorship.accountName}</dd></div>
            <div>
              <dt>Account number</dt>
              <dd className="pay__num">
                {sponsorship.accountNumber}
                <button type="button" className="pay__copy" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
              </dd>
            </div>
          </dl>
          <p className="pay__note">
            For sponsorship packages or partnership enquiries, call or WhatsApp <strong>{contact.phone}</strong> or
            email <strong>{contact.email}</strong>. Thank you for helping the light shine.
          </p>
        </div>
      </div>
    </section>
  )
}
