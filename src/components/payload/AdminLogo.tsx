import React from 'react'
import Image from 'next/image'
import logoImg from '../../../public/logo.png'

export function AdminLogo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        textAlign: 'center',
      }}
    >
      <Image
        src={logoImg}
        alt="India Advertisement"
        width={52}
        height={52}
        priority
        style={{
          borderRadius: '12px',
          objectFit: 'cover',
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span
          style={{
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--theme-text, currentColor)',
            lineHeight: 1.2,
          }}
        >
          India Advertisement
        </span>
        <span
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--theme-elevation-500, #64748b)',
            lineHeight: 1.2,
          }}
        >
          Admin Console
        </span>
      </div>
    </div>
  )
}
