'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, Leaf, LockKeyhole, Mail, MapPin, UserRound } from 'lucide-react'

type AuthMode = 'signin' | 'signup'

export function AuthView() {
  const [mode, setMode] = useState<AuthMode>('signin')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [message, setMessage] = useState('')

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (mode === 'signup' && password !== confirmation) {
      setMessage('Those passwords don’t match yet.')
      return
    }
    setMessage('Account service is not connected yet. Your details were not sent or saved.')
  }

  return <main className="auth-page page-width"><div className="auth-art"><div className="auth-art-content"><span className="eyebrow">GOOD FOOD FINDS A WAY</span><h1>Bring your neighborhood a little closer.</h1><p>One shared basket can make somebody’s whole day.</p><div className="auth-art-stamp"><Leaf /><span>Grown in community<br />shared with care</span></div></div></div><section className="auth-panel"><Link href="/" className="auth-back"><ArrowLeft size={15} /> Back to PantryLoop</Link><div className="auth-form-wrap"><div className="auth-mark"><Leaf /></div><span className="eyebrow">WELCOME TO THE LOOP</span><h2>{mode === 'signin' ? 'Good to see you.' : 'Join your neighbors.'}</h2><p>{mode === 'signin' ? 'Sign in to share, find, and keep track of good food.' : 'Create an account to share and find good food nearby.'}</p><div className="auth-mode-toggle" role="group" aria-label="Account action"><button type="button" aria-pressed={mode === 'signin'} className={mode === 'signin' ? 'selected' : ''} onClick={() => { setMode('signin'); setPassword(''); setConfirmation(''); setMessage('') }}>Sign in</button><button type="button" aria-pressed={mode === 'signup'} className={mode === 'signup' ? 'selected' : ''} onClick={() => { setMode('signup'); setPassword(''); setConfirmation(''); setMessage('') }}>Create account</button></div><form className="stacked-form" onSubmit={submit}>{mode === 'signup' && <><label htmlFor="auth-name">Your name</label><div className="input-with-icon"><UserRound size={17} /><input id="auth-name" type="text" placeholder="Your name" autoComplete="name" minLength={2} maxLength={80} required /></div></>}<label htmlFor="auth-email">Email address</label><div className="input-with-icon"><Mail size={17} /><input id="auth-email" type="email" placeholder="you@example.com" autoComplete="email" required /></div>{mode === 'signup' && <><label htmlFor="auth-zip">ZIP code</label><div className="input-with-icon"><MapPin size={17} /><input id="auth-zip" type="text" inputMode="numeric" placeholder="94110" autoComplete="postal-code" pattern="[0-9]{5}" title="Enter a 5-digit ZIP code" required /></div></>}<label htmlFor="auth-password">Password</label><div className="input-with-icon"><LockKeyhole size={17} /><input id="auth-password" type="password" placeholder="At least 8 characters" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required /></div>{mode === 'signup' && <><label htmlFor="auth-confirm">Confirm password</label><div className="input-with-icon"><LockKeyhole size={17} /><input id="auth-confirm" type="password" placeholder="Re-enter your password" autoComplete="new-password" minLength={8} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required /></div></>}<button className="button button-primary full-button" type="submit">{mode === 'signin' ? 'Continue' : 'Create account'}</button>{message && <p className={`form-feedback ${message.startsWith('Those passwords') ? 'error' : 'info'}`} role="status">{message}</p>}</form><p className="auth-legal">Account actions are preview-only until an authentication service is connected. Your details are not sent or saved.</p></div></section></main>
}
