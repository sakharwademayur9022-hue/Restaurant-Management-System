import { useState } from 'react'

const money = (value) => `₹${value}`

export default function PaymentModal({ open, total, onClose, onPaid }) {
  const [method, setMethod] = useState('card')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  if (!open) return null

  const closeModal = () => {
    setProcessing(false)
    setError('')
    onClose()
  }

  const handlePay = (event) => {
    event.preventDefault()
    setError('')

    if (method === 'card') {
      const form = new FormData(event.currentTarget)
      const cardName = String(form.get('cardName') ?? '').trim()
      const card = String(form.get('card') ?? '').replace(/\s/g, '')
      const expiry = String(form.get('expiry') ?? '')
      const cvv = String(form.get('cvv') ?? '')
      const expiryMatch = expiry.match(/^(\d{2})\/(\d{2})$/)
      const expiryValid =
        expiryMatch &&
        Number(expiryMatch[1]) >= 1 &&
        Number(expiryMatch[1]) <= 12 &&
        Number(`20${expiryMatch[2]}`) >= new Date().getFullYear()

      if (cardName.length < 2 || !/^\d{16}$/.test(card) || !expiryValid || !/^\d{3,4}$/.test(cvv)) {
        setError('Enter the cardholder name, a valid 16-digit card number, expiry and CVV.')
        return
      }
    }

    if (method === 'upi') {
      const form = new FormData(event.currentTarget)
      const upi = String(form.get('upi') ?? '')
      if (!/^[\w.-]+@[\w.-]+$/.test(upi)) {
        setError('Enter a valid UPI ID, such as name@bank.')
        return
      }
    }

    setProcessing(true)
    window.setTimeout(() => {
      setProcessing(false)
      onPaid(method)
    }, 900)
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) closeModal()
    }}>
      <div className="payment-modal" role="dialog" aria-modal="true" aria-labelledby="payment-title">
        <div className="payment-heading">
          <div>
            <p className="eyebrow">Secure checkout</p>
            <h2 id="payment-title">Payment</h2>
          </div>
          <button type="button" onClick={closeModal} aria-label="Close payment">×</button>
        </div>

        <form onSubmit={handlePay}>
          <div className="payment-methods" role="radiogroup" aria-label="Payment method">
            {[
              ['card', 'Card', '💳'],
              ['upi', 'UPI', '📱'],
              ['cash', 'COD', '💵'],
            ].map(([value, label, icon]) => (
              <button
                type="button"
                role="radio"
                aria-checked={method === value}
                key={value}
                className={method === value ? 'active' : ''}
                onClick={() => { setMethod(value); setError('') }}
              >
                <span>{icon}</span>{label}
              </button>
            ))}
          </div>

          {method === 'card' && (
            <div className="payment-fields">
              <label>Cardholder name<input name="cardName" autoComplete="cc-name" placeholder="Name on card" required /></label>
              <label>Card number<input name="card" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" maxLength="19" required /></label>
              <div>
                <label>Expiry<input name="expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" maxLength="5" required /></label>
                <label>CVV<input name="cvv" type="password" inputMode="numeric" autoComplete="cc-csc" placeholder="123" maxLength="4" required /></label>
              </div>
            </div>
          )}
          {method === 'upi' && (
            <div className="payment-fields">
              <label>UPI ID<input name="upi" placeholder="name@bank" /></label>
            </div>
          )}
          {method === 'cash' && (
            <div className="cod-message">
              <span>💵</span>
              <p><strong>Pay when your order arrives.</strong><br />Please keep the exact amount ready.</p>
            </div>
          )}

          {error && <p className="payment-error" role="alert">{error}</p>}
          <button className="pay-button" type="submit" disabled={processing}>
            {processing ? 'Processing...' : method === 'cash' ? `Confirm order · ${money(total)}` : `Pay ${money(total)}`}
          </button>
        </form>
        <p className="demo-note">Demo checkout — no real payment will be processed.</p>
      </div>
    </div>
  )
}
