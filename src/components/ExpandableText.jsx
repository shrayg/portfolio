import { useState } from 'react'

function ExpandableText({ preview, fullText, expandText = "(Expand)" }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <span>
      {isExpanded ? fullText : preview}{' '}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-bright-green hover:text-white transition-colors duration-200 underline cursor-pointer"
      >
        {isExpanded ? "(Collapse)" : expandText}
      </button>
    </span>
  )
}

export default ExpandableText

