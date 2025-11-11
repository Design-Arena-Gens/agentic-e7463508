'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentScene, setCurrentScene] = useState(0)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scenes = [
    {
      title: "iPhone 15 Pro",
      subtitle: "Titanium. So strong. So light. So Pro.",
      delay: 0
    },
    {
      title: "A17 Pro chip",
      subtitle: "Game‑changing performance.",
      delay: 3000
    },
    {
      title: "Action button",
      subtitle: "One button. Endless possibilities.",
      delay: 6000
    },
    {
      title: "Pro camera system",
      subtitle: "Telephoto. Wide. Ultra Wide.",
      delay: 9000
    }
  ]

  useEffect(() => {
    const timers = scenes.map((scene, index) =>
      setTimeout(() => setCurrentScene(index), scene.delay)
    )

    return () => timers.forEach(timer => clearTimeout(timer))
  }, [])

  return (
    <main className={styles.main}>
      <div className={styles.videoContainer}>
        <div className={styles.videoOverlay} />

        {/* Animated gradient background simulating video */}
        <div className={styles.animatedBackground}>
          <div className={styles.gradient1} />
          <div className={styles.gradient2} />
          <div className={styles.gradient3} />
        </div>

        {/* Product visualization */}
        <div className={styles.productContainer}>
          <div className={styles.iPhone}>
            <div className={styles.screen}>
              <div className={styles.dynamicIsland} />
              <div className={styles.screenGlow} />
            </div>
            <div className={styles.phoneFrame} />
            <div className={styles.actionButton} />
          </div>
        </div>

        {/* Content overlay */}
        <div className={styles.contentOverlay}>
          <div className={styles.logo}>
            <AppleLogo />
          </div>

          <div className={styles.textContent}>
            {scenes.map((scene, index) => (
              <div
                key={index}
                className={`${styles.scene} ${currentScene === index ? styles.active : ''} ${currentScene > index ? styles.past : ''}`}
              >
                <h1 className={styles.title}>{scene.title}</h1>
                <p className={styles.subtitle}>{scene.subtitle}</p>
              </div>
            ))}
          </div>

          <div className={styles.cta}>
            <button className={styles.buyButton}>Buy</button>
            <button className={styles.learnButton}>Learn more</button>
          </div>

          <div className={styles.footer}>
            <p className={styles.tagline}>Think Different</p>
          </div>
        </div>

        {/* Floating particles effect */}
        <div className={styles.particles}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={styles.particle}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </div>
    </main>
  )
}

function AppleLogo() {
  return (
    <svg width="50" height="60" viewBox="0 0 50 60" fill="currentColor">
      <path d="M42.1,34.3c-0.1-8.1,6.6-12,6.9-12.2c-3.8-5.5-9.6-6.3-11.7-6.4c-5-0.5-9.7,2.9-12.2,2.9c-2.5,0-6.4-2.8-10.5-2.8
        c-5.4,0.1-10.4,3.1-13.2,8c-5.6,9.7-1.4,24.1,4,32c2.6,3.9,5.8,8.2,9.9,8.1c4-0.2,5.5-2.6,10.3-2.6c4.8,0,6.1,2.6,10.4,2.5
        c4.3-0.1,7-3.9,9.6-7.8c3-4.5,4.2-8.9,4.3-9.1C49.8,47.7,42.2,44.9,42.1,34.3z M35.3,11.1c2.2-2.6,3.6-6.3,3.2-9.9
        c-3.1,0.1-6.9,2.1-9.1,4.7c-2,2.3-3.7,6-3.2,9.5C29.6,15.7,33.1,13.7,35.3,11.1z"/>
    </svg>
  )
}
