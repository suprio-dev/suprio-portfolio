import { useEffect, useState } from 'react'

const lines = ['suprio@dev:~$ npm run portfolio', '✓ loading projects', '✓ loading open source', '✓ ready']

export default function BootScreen({ onDone }) {
  const [count, setCount] = useState(1)

  useEffect(() => {
    const timer = setTimeout(
      () => (count < lines.length ? setCount(count + 1) : onDone()),
      400,
    )
    return () => clearTimeout(timer)
  }, [count, onDone])

  return (
    <button
      type="button"
      onClick={onDone}
      aria-label="Skip intro"
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-bg font-mono text-sm sm:text-base"
    >
      <span className="block w-72 text-left">
        {lines.slice(0, count).map((line, i) => (
          <span key={line} className={`block py-1 ${i === 0 ? 'text-ink' : 'text-blue'}`}>
            {line}
          </span>
        ))}
      </span>
      <span className="mt-6 text-xs text-muted">click to skip</span>
    </button>
  )
}