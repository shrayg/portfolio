import { useState, useRef, useEffect } from 'react'

function TerminalInput({ onCommand, prompt = "user@shraygupta.com $ " }) {
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const measureRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onCommand(input.trim())
      setInput('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center">
      <span className="text-bright-green font-chungus text-base font-bold mr-2">
        {prompt}
      </span>
      <div className="flex-1 flex items-center relative">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent border-none outline-none text-transparent font-chungus text-base font-bold flex-1 focus:outline-none"
          style={{ caretColor: 'transparent' }}
          autoFocus
        />
        <span 
          ref={measureRef}
          className="absolute left-0 text-bright-green font-chungus text-base font-bold pointer-events-none whitespace-pre"
        >
          {input}
          <span className="inline-block bg-bright-green w-2 h-4 align-middle animate-pulse" style={{ marginLeft: '1px' }}></span>
        </span>
      </div>
    </form>
  )
}

export default TerminalInput

