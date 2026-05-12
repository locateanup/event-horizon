'use client'

import { useEffect } from 'react'

export default function CopyCodeButton() {
  useEffect(() => {
    const blocks = document.querySelectorAll('pre')

    blocks.forEach(pre => {
      if (pre.querySelector('.copy-btn')) return

      pre.style.position = 'relative'

      const btn = document.createElement('button')
      btn.className = 'copy-btn'
      btn.textContent = 'Copy'
      btn.style.cssText = `
        position:absolute; top:10px; right:10px;
        font-size:11px; padding:3px 10px; border-radius:5px;
        background:#2a2a2a; color:#9ca3af; border:1px solid #3a3a3a;
        cursor:pointer; transition:color 0.15s;
      `

      btn.addEventListener('mouseenter', () => { btn.style.color = 'var(--color-primary)' })
      btn.addEventListener('mouseleave', () => { btn.style.color = '#9ca3af' })

      btn.addEventListener('click', async () => {
        const code = pre.querySelector('code')?.innerText ?? ''
        await navigator.clipboard.writeText(code)
        btn.textContent = 'Copied!'
        setTimeout(() => { btn.textContent = 'Copy' }, 2000)
      })

      pre.appendChild(btn)
    })
  }, [])

  return null
}
