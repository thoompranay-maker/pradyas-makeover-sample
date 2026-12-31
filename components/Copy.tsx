'use client'
import { useState } from 'react'
import { Copy as CopyIcon } from 'lucide-react'
export default function Copy({ text, label }: { text: string; label: string }) {
  const [result, set] = useState('')
  return (
    <div>
      <button
        type="button"
        className="btn olive"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            set('Copied to your clipboard.')
          } catch {
            set('Select the text above and use your device’s Copy command.')
          }
        }}
      >
        <CopyIcon size={17} />
        {label}
      </button>
      <p role="status">{result}</p>
    </div>
  )
}
