import { useState, useEffect } from 'react'

const images = [
  '/images/IMG_0024.JPG',
  '/images/IMG_0830.JPG',
  '/images/IMG_0838.JPG',
  '/images/IMG_0839.JPG',
  '/images/IMG_0851.JPG',
  '/images/IMG_2029 (1).JPG',
  '/images/IMG_2030.JPG',
  '/images/IMG_2036.JPG',
  '/images/IMG_2039.JPG',
  '/images/IMG_6646.JPG',
  '/images/IMG_6648.JPG',
  '/images/IMG_7225.JPG',
  '/images/IMG_7290.JPG',
  '/images/IMG_7293.JPG',
  '/images/IMG_8120.JPG',
  '/images/IMG_8850.jpg',
  '/images/IMG_9098.JPG',
  '/images/IMG_9873.JPG',
]

function MusicPlayer() {
  const [showSpotify, setShowSpotify] = useState(false)

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setShowSpotify(!showSpotify)}
        className="w-14 h-14 bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        title="Musique"
      >
        {showSpotify ? '✕' : '🎵'}
      </button>

      {showSpotify && (
        <div className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-2xl p-2 animate-fade-in">
          <iframe
            src="https://open.spotify.com/embed/track/3ZWhFbqXvX3rBQHG8XpnJS?utm_source=generator&theme=0"
            width="300"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl"
          />
          <p className="text-center text-pink-500 text-sm mt-2 font-medium">
            Ayra Starr - Rhythm & Blues 💕
          </p>
        </div>
      )}
    </div>
  )
}

function FloatingHearts({ type }) {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const newHearts = []
    const heartEmoji = type === 'love' ? ['💖', '💕', '❤️', '💗', '💓', '💞'] : ['💔', '😢', '🥺']

    for (let i = 0; i < 30; i++) {
      newHearts.push({
        id: i,
        emoji: heartEmoji[Math.floor(Math.random() * heartEmoji.length)],
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2,
        size: 1.5 + Math.random() * 2,
      })
    }
    setHearts(newHearts)
  }, [type])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-fall"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}rem`,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  )
}

// Pétales de roses qui tombent en continu
function FallingPetals() {
  const [petals, setPetals] = useState([])

  useEffect(() => {
    const petalEmojis = ['🌸', '🪻', '🩷', '💮', '🏵️']
    const newPetals = []

    for (let i = 0; i < 25; i++) {
      newPetals.push({
        id: i,
        emoji: petalEmojis[Math.floor(Math.random() * petalEmojis.length)],
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 10 + Math.random() * 8,
        size: 1 + Math.random() * 1.5,
        opacity: 0.4 + Math.random() * 0.4,
      })
    }
    setPetals(newPetals)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-5">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-petal-fall"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            fontSize: `${petal.size}rem`,
            opacity: petal.opacity,
          }}
        >
          {petal.emoji}
        </div>
      ))}
    </div>
  )
}

// Grands coeurs semi-transparents en arrière-plan
function BigHearts() {
  const hearts = [
    { top: '10%', left: '15%', size: '180px', rotate: '-15deg', opacity: 0.08 },
    { top: '60%', right: '10%', size: '220px', rotate: '20deg', opacity: 0.06 },
    { bottom: '20%', left: '20%', size: '150px', rotate: '10deg', opacity: 0.07 },
    { top: '30%', right: '25%', size: '120px', rotate: '-25deg', opacity: 0.05 },
    { bottom: '40%', right: '30%', size: '160px', rotate: '5deg', opacity: 0.06 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-1">
      {hearts.map((heart, index) => (
        <div
          key={index}
          className="absolute animate-pulse-slow"
          style={{
            ...heart,
            width: heart.size,
            height: heart.size,
            transform: `rotate(${heart.rotate})`,
            opacity: heart.opacity,
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-pink-500">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      ))}
    </div>
  )
}

// Initiales E + N stylisées
function Initials() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-2 flex items-center justify-center">
      <div className="absolute text-pink-300/10 font-script text-[20rem] md:text-[30rem] font-bold select-none animate-pulse-very-slow">
        E<span className="text-red-300/10 mx-4">&</span>N
      </div>
    </div>
  )
}

// Particules de coeurs flottants en continu
function BackgroundParticles() {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const hearts = ['💕', '💗', '✨', '💫', '♥']
    const newParticles = []

    for (let i = 0; i < 15; i++) {
      newParticles.push({
        id: i,
        emoji: hearts[Math.floor(Math.random() * hearts.length)],
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 6,
        size: 0.8 + Math.random() * 1.2,
        opacity: 0.3 + Math.random() * 0.4,
      })
    }
    setParticles(newParticles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-3">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-float-around"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            fontSize: `${particle.size}rem`,
            opacity: particle.opacity,
          }}
        >
          {particle.emoji}
        </div>
      ))}
    </div>
  )
}

// Background avec dégradé animé et parallax sur les photos
function PhotoBackground({ mousePosition }) {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Dégradé animé */}
      <div className="absolute inset-0 animated-gradient" />

      {/* Overlay subtil */}
      <div className="absolute inset-0 bg-white/10" />

      {/* Photos avec effet parallax */}
      {images.map((img, index) => {
        const positions = [
          // Coins
          { top: '2%', left: '1%', rotate: '-15deg', depth: 0.02 },
          { top: '3%', right: '2%', rotate: '12deg', depth: 0.03 },
          { bottom: '2%', left: '2%', rotate: '8deg', depth: 0.025 },
          { bottom: '3%', right: '1%', rotate: '-10deg', depth: 0.02 },
          // Milieu gauche/droite
          { top: '30%', left: '0%', rotate: '6deg', depth: 0.03 },
          { top: '55%', left: '1%', rotate: '-12deg', depth: 0.025 },
          { top: '32%', right: '0%', rotate: '-8deg', depth: 0.02 },
          { top: '58%', right: '1%', rotate: '10deg', depth: 0.03 },
          // Haut éparpillé
          { top: '0%', left: '25%', rotate: '5deg', depth: 0.02 },
          { top: '5%', left: '45%', rotate: '-6deg', depth: 0.025 },
          { top: '0%', right: '25%', rotate: '-9deg', depth: 0.03 },
          // Bas éparpillé
          { bottom: '0%', left: '28%', rotate: '-7deg', depth: 0.025 },
          { bottom: '5%', left: '50%', rotate: '8deg', depth: 0.02 },
          { bottom: '0%', right: '28%', rotate: '11deg', depth: 0.03 },
          // Intermédiaires
          { top: '18%', left: '8%', rotate: '14deg', depth: 0.02 },
          { top: '20%', right: '10%', rotate: '-13deg', depth: 0.025 },
          { bottom: '20%', left: '6%', rotate: '-5deg', depth: 0.03 },
          { bottom: '18%', right: '8%', rotate: '7deg', depth: 0.02 },
        ]
        const pos = positions[index % positions.length]

        const parallaxX = (mousePosition.x - 0.5) * pos.depth * 100
        const parallaxY = (mousePosition.y - 0.5) * pos.depth * 100

        return (
          <div
            key={index}
            className="absolute w-36 h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-2xl overflow-hidden shadow-2xl opacity-75 hover:opacity-100 hover:scale-110 transition-all duration-500 border-4 border-white/90 hover:z-40"
            style={{
              ...pos,
              transform: `rotate(${pos.rotate}) translate(${parallaxX}px, ${parallaxY}px)`,
            }}
          >
            <img
              src={img}
              alt={`Photo ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        )
      })}
    </div>
  )
}

function App() {
  const [answer, setAnswer] = useState(null)
  const [showEffect, setShowEffect] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
  const [noClickedOnce, setNoClickedOnce] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })

  const getRandomPosition = () => {
    const marginX = 150
    const buttonWidth = 300
    const buttonHeight = 60
    const minX = marginX
    const maxX = window.innerWidth - buttonWidth - marginX
    // Zone verticale centrée (entre 25% et 65% de la hauteur)
    const minY = window.innerHeight * 0.25
    const maxY = window.innerHeight * 0.65
    return {
      x: minX + Math.random() * (maxX - minX),
      y: minY + Math.random() * (maxY - minY),
    }
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleYes = () => {
    setShowEffect(true)
    setAnswer('yes')
  }

  const handleNo = () => {
    if (!noClickedOnce) {
      setNoClickedOnce(true)
      setNoButtonPosition(getRandomPosition())
    } else {
      setShowEffect(true)
      setAnswer('no')
    }
  }

  const handleNoMouseEnter = () => {
    if (noClickedOnce) {
      setNoButtonPosition(getRandomPosition())
    }
  }

  if (answer === 'yes') {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4">
        <PhotoBackground mousePosition={mousePosition} />
        <BigHearts />
        <Initials />
        <BackgroundParticles />
        <FallingPetals />
        <MusicPlayer />
        {showEffect && <FloatingHearts type="love" />}
        <div className="relative z-10 text-center glass-card p-8 md:p-12 rounded-3xl shadow-2xl">
          <div className="text-8xl mb-8 animate-pulse">🥰</div>
          <h1 className="text-3xl md:text-5xl font-bold text-pink-600 mb-4">
            Très bon choix Niva Nelson
          </h1>
          <p className="text-xl md:text-2xl text-pink-500">
            Ton chéri en est ravi ! 😍💖
          </p>
        </div>
      </div>
    )
  }

  if (answer === 'no') {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4">
        <PhotoBackground mousePosition={mousePosition} />
        <BigHearts />
        <Initials />
        <BackgroundParticles />
        <FallingPetals />
        <MusicPlayer />
        {showEffect && <FloatingHearts type="sad" />}
        <div className="relative z-10 text-center glass-card p-8 md:p-12 rounded-3xl shadow-2xl">
          <div className="text-8xl mb-8">😭</div>
          <h1 className="text-3xl md:text-5xl font-bold text-pink-600 mb-4">
            Tu as déçu ton futur mari
          </h1>
          <p className="text-xl md:text-2xl text-pink-500 mb-8">
            💔
          </p>
          <button
            onClick={() => {
              setAnswer(null)
              setShowEffect(false)
            }}
            className="px-8 py-4 bg-pink-500 text-white rounded-full text-xl font-semibold hover:bg-pink-600 transition-all duration-300 hover:scale-105"
          >
            Réessayer
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      <PhotoBackground mousePosition={mousePosition} />
      <BigHearts />
      <Initials />
      <BackgroundParticles />
      <FallingPetals />
      <MusicPlayer />
      <div className="relative z-10 text-center glass-card p-8 md:p-12 rounded-3xl shadow-2xl">
        <div className="text-6xl md:text-7xl mb-6 flex justify-center gap-3 animate-bounce">
          <span>💐</span>
          <span>💝</span>
          <span>🍫</span>
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-pink-600 mb-12">
          Veux-tu être ma Valentine Niva Nelson ?
        </h1>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button
            onClick={handleYes}
            className="px-12 py-4 bg-pink-500 text-white rounded-full text-2xl font-semibold hover:bg-pink-600 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
          >
            Oui 💖
          </button>

          {!noClickedOnce ? (
            <button
              onClick={handleNo}
              className="px-12 py-4 bg-gray-300 text-gray-700 rounded-full text-2xl font-semibold hover:bg-gray-400 transition-all duration-300 shadow-lg"
            >
              Non 💔
            </button>
          ) : (
            <button
              onClick={handleNo}
              onMouseEnter={handleNoMouseEnter}
              className="fixed px-6 py-4 bg-gray-300 text-gray-700 rounded-full text-lg font-semibold shadow-lg transition-all duration-200 z-50 whitespace-nowrap"
              style={{
                left: noButtonPosition.x,
                top: noButtonPosition.y,
              }}
            >
              Tu es turbulente Niva Nelson 😏
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
