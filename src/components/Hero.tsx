import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { heroPreviews } from '../data'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-main">
        <motion.div
          className="hero-kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <span>01</span>
          <p>Des formes calmes pour<br />des intérieurs vivants.</p>
        </motion.div>

        <motion.div
          className="hero-product"
          data-cursor="large"
          initial={{ opacity: 0, scale: 0.91, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1200&auto=format&fit=crop"
            alt="Fauteuil Koda vert dans un intérieur lumineux"
          />
          <span className="image-label">Le Koda · Olive</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 55 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          simply<span>furniture</span>
        </motion.h1>

        <motion.a
          href="#about"
          className="scroll-cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <ArrowDown size={17} />
          <span>Découvrir</span>
        </motion.a>
      </div>

      <motion.aside
        className="hero-previews"
        initial={{ opacity: 0, x: 45 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.55, duration: 0.8 }}
      >
        <div className="preview-list">
          {heroPreviews.map((item, index) => (
            <motion.a
              href="#shop"
              className="preview-card"
              key={item.name}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0, y: [0, -4, 0] }}
              transition={{
                opacity: { delay: 0.65 + index * 0.1 },
                x: { delay: 0.65 + index * 0.1 },
                y: { delay: 1 + index * 0.2, duration: 4, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <div className="preview-image">
                <img src={item.image} alt={item.name} />
                <span>New</span>
              </div>
              <p>{item.name}</p>
              <ArrowRight size={14} />
            </motion.a>
          ))}
        </div>
        <p className="preview-note">Simple furniture<br />for a soft life.</p>
        <a href="#categories" className="positions-button">Voir la collection <ArrowRight size={16} /></a>
      </motion.aside>
    </section>
  )
}
