'use client'

import { useState } from 'react'
import Image from 'next/image'

const FALLBACK = '/eslresource/hero.jpg'

/** A resource's picture. These are often links to other sites, so a dead one shows our own picture instead. */
export default function ResourceImage({ src, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null)
  return <Image {...props} src={failedSrc === src ? FALLBACK : src} onError={() => setFailedSrc(src)} />
}
