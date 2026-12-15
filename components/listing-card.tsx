'use client'

import { useState } from 'react'
import { ArrowUpRight, MapPin, Package } from 'lucide-react'
import { expiryLabel, previewPantryService, type PantryItem } from '@/lib/pantry-data'

const visuals: Record<string, string> = { tomatoes: 'food-tomato', bread: 'food-bread', greens: 'food-greens', oat: 'food-oat', berries: 'food-berries' }

export function ListingCard({ item, onClaim }: { item: PantryItem; onClaim?: (item: PantryItem) => void }) {
  const expiry = expiryLabel(item.expiresInDays)
  return <article className="listing-card">
    <div className={`listing-visual ${visuals[item.image] ?? 'food-greens'}`} aria-hidden="true"><span className="visual-caption">{item.category}</span><span className={`expiry-badge ${expiry.tone}`}>{expiry.label}</span></div>
    <div className="listing-card-content">
      <div className="listing-heading"><h3>{item.name}</h3><span className="quantity-pill">{item.quantity}</span></div>
      <p className="listing-description">{item.description}</p>
      <div className="listing-meta"><span><MapPin size={14} />{item.location}</span><span><Package size={14} />{item.donor}</span></div>
      {onClaim && <button type="button" className="text-action" onClick={() => onClaim(item)}>Claim this food <ArrowUpRight size={15} /></button>}
    </div>
  </article>
}

export function ClaimDialog({ item, onClose }: { item: PantryItem | null; onClose: () => void }) {
  const [code, setCode] = useState('')
  const [feedback, setFeedback] = useState('')
  const [success, setSuccess] = useState(false)
  if (!item) return null
  async function verify(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = await previewPantryService.claimListing(item!.id, code)
    setFeedback(result.message)
    setSuccess(result.success)
  }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="claim-modal" role="dialog" aria-modal="true" aria-labelledby="claim-title"><button type="button" className="modal-close" onClick={onClose} aria-label="Close claim dialog">×</button><span className="eyebrow">A little food goes a long way</span><h2 id="claim-title">Claim {item.name}</h2><p>Ask {item.donor} for the 4-digit pickup code, then enter it here to verify your claim.</p><form onSubmit={verify}><label htmlFor="claim-code">Pickup code</label><input id="claim-code" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 4))} maxLength={4} inputMode="numeric" pattern="[0-9]{4}" placeholder="4829" required aria-describedby="claim-feedback" /><button className="button button-primary full-button" type="submit">Verify pickup code</button></form>{feedback && <p id="claim-feedback" className={`form-feedback ${success ? 'success' : 'error'}`} role="status">{feedback}</p>}</section></div>
}
