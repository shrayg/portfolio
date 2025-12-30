import { useState } from 'react'

function ImagePreview({ src, alt, previewText = "(Preview)" }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <span className="inline">
        {alt}{' '}
        <button
          onClick={() => setIsOpen(true)}
          className="text-bright-green hover:text-white transition-colors duration-200 underline cursor-pointer"
        >
          {previewText}
        </button>
      </span>
      
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] p-4">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-white text-2xl font-bold hover:text-bright-green transition-colors duration-200"
            >
              ×
            </button>
            <img
              src={src}
              alt={alt}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default ImagePreview

