import React from 'react'
import Image from 'next/image'
import logoImg from '../../../public/logo.png'

export function AdminIcon() {
  return (
    <Image
      src={logoImg}
      alt="India Advertisement"
      width={24}
      height={24}
      priority
      style={{
        borderRadius: '6px',
        objectFit: 'cover',
        display: 'block',
      }}
    />
  )
}
