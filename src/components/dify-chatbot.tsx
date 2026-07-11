'use client'

import { useEffect } from 'react'

export function DifyChatbot() {
  useEffect(() => {
    ;(window as any).difyChatbotConfig = {
      token: 'SRfNs5g8znfCAerE',
      inputs: {},
      systemVariables: {},
      userVariables: {},
    }

    const script = document.createElement('script')
    script.src = 'https://udify.app/embed.min.js'
    script.id = 'SRfNs5g8znfCAerE'
    script.defer = true
    document.body.appendChild(script)

    return () => {
      const el = document.getElementById('SRfNs5g8znfCAerE')
      if (el) el.remove()
    }
  }, [])

  return null
}