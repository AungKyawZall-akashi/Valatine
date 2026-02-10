import { useState } from 'react'
import Confetti from 'react-confetti'

function App() {
  const [yesPressed, setYesPressed] = useState(false)
  const [noBtnStyle, setNoBtnStyle] = useState({})
  const [noCount, setNoCount] = useState(0)

  const handleNoHover = () => {
    // Button dimensions (approximate to be safe)
    const buttonWidth = 200
    const buttonHeight = 60
    const padding = 20

    // Get viewport dimensions
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    // Calculate available space
    const maxX = viewportWidth - buttonWidth - padding
    const maxY = viewportHeight - buttonHeight - padding
    
    // Generate new position with padding
    const x = Math.max(padding, Math.random() * maxX)
    const y = Math.max(padding, Math.random() * maxY)

    setNoBtnStyle({
      position: 'absolute',
      left: `${x}px`,
      top: `${y}px`,
      transition: 'all 0.3s ease', // Smooth movement
    })
    setNoCount(noCount + 1)
  }

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
    ]
    return phrases[Math.min(noCount, phrases.length - 1)]
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#ffe6e6] overflow-hidden w-full relative font-['Pacifico']">
      {/* Background Hearts Pattern (simulated with CSS or simple image if available, using simple CSS dots/hearts for now) */}
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{
        backgroundImage: 'radial-gradient(#ff99aa 2px, transparent 2px)',
        backgroundSize: '30px 30px'
      }}></div>

      {yesPressed ? (
        <>
          <Confetti recycle={true} numberOfPieces={500} />
          <img 
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" 
            alt="Bears Kissing" 
            className="h-[300px] mb-8"
          />
          <div className="text-6xl font-bold text-[#ff4d6d] animate-bounce text-center drop-shadow-lg">
            Yippy! ❤️
          </div>
          <p className="text-2xl mt-4 text-[#ff4d6d]">I knew you would say yes!</p>
        </>
      ) : (
        <div className="z-10 text-center flex flex-col items-center">
          <img 
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif" 
            alt="Bear with flowers" 
            className="h-[250px] mb-8 object-contain"
          />
          
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-12 drop-shadow-sm px-4">
            Will you be my Valentine?
          </h1>
          
          <div className="flex items-center justify-center gap-6 flex-wrap px-4">
            <button
              className="bg-[#2ecc71] hover:bg-[#27ae60] text-white font-bold py-3 px-8 rounded-lg text-2xl shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer min-w-[120px]"
              onClick={() => setYesPressed(true)}
              style={{ fontSize: `${Math.min(24 + noCount * 2, 60)}px` }}
            >
              Yes
            </button>
            <button
              className="bg-[#e74c3c] hover:bg-[#c0392b] text-white font-bold py-3 px-8 rounded-lg text-2xl shadow-lg cursor-pointer min-w-[120px]"
              style={noBtnStyle}
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
            >
              {getNoButtonText()}
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="absolute bottom-4 right-4 bg-pink-100/80 px-4 py-2 rounded-full border border-pink-300 text-pink-600 font-sans text-sm font-medium shadow-sm">
        Made by <span className="text-red-500">Akashi</span>
      </div>
    </div>
  )
}

export default App
