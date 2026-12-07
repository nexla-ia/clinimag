import React from 'react'
import { Check } from 'lucide-react'
import { GRANTABLE_SCREENS } from '../lib/screenAccess'

// Seletor de telas extras liberadas pra um usuário não-admin.
export default function ScreenAccessPicker({ role, value = [], onChange, labelStyle }) {
  if (role === 'admin') {
    return (
      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        Admin já tem acesso a todas as telas.
      </div>
    )
  }
  const toggle = (key) => {
    const set = new Set(value)
    set.has(key) ? set.delete(key) : set.add(key)
    onChange(GRANTABLE_SCREENS.map(s => s.key).filter(k => set.has(k)))
  }
  return (
    <div>
      <label style={labelStyle}>
        Telas liberadas <span style={{ fontWeight: 400, textTransform: 'none' }}>(além das de operador)</span>
      </label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {GRANTABLE_SCREENS.map(s => {
          const on = value.includes(s.key)
          return (
            <button key={s.key} type="button" onClick={() => toggle(s.key)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '7px 12px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                cursor: 'pointer', transition: 'all .12s',
                border: `1px solid ${on ? '#2563EB' : 'var(--border)'}`,
                background: on ? '#EFF6FF' : 'transparent',
                color: on ? '#1D4ED8' : 'var(--text-secondary)',
              }}>
              <span style={{
                width: 15, height: 15, borderRadius: 4, display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center',
                border: `1.5px solid ${on ? '#2563EB' : '#CBD5E1'}`,
                background: on ? '#2563EB' : '#fff',
              }}>
                {on && <Check size={11} color="#fff" strokeWidth={3} />}
              </span>
              {s.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
