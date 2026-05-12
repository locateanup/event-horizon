'use client'

import { useEffect } from 'react'
import mediumZoom from 'medium-zoom'

export default function ImageZoom() {
  useEffect(() => {
    const zoom = mediumZoom('.prose img', {
      background: 'rgba(0,0,0,0.85)',
      margin: 24,
    })
    return () => { zoom.detach() }
  }, [])

  return null
}
