import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Check } from 'lucide-react'
import { CartDrawer, Cursor, Header } from './components/GlobalUI'
import { Hero } from './components/Hero'
import { About, Categories, Footer, Products, SecretCollection, Testimonials, Values } from './components/Sections'
import type { Product } from './data'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const appRef = useRef<HTMLDivElement>(null)
  const [cart, setCart] = useState<Product[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  useLayoutEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.85 })
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 45 }, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 84%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('.stagger-grid').forEach((grid) => {
        const children = grid.querySelectorAll('.stagger-child')
        gsap.fromTo(children, { opacity: 0, y: 42 }, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: grid, start: 'top 84%', once: true },
        })
      })
    }, appRef)

    return () => {
      context.revert()
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  const addToCart = (product: Product) => {
    setCart((items) => [...items, product])
    setToast(`${product.name} ajouté au panier`)
    window.setTimeout(() => setToast(''), 2400)
  }

  const removeFromCart = (index: number) => {
    setCart((items) => items.filter((_, itemIndex) => itemIndex !== index))
  }

  return (
    <div ref={appRef} className="app-shell">
      <Cursor />
      <Header cartCount={cart.length} onCartOpen={() => setCartOpen(true)} />
      <main>
        <Hero />
        <About />
        <Categories />
        <SecretCollection />
        <Products onAdd={addToCart} />
        <Values />
        <Testimonials />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onAddOne={addToCart} />
      <AnimatePresence>
        {toast && (
          <motion.div className="toast" initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.96 }}>
            <span><Check size={16} /></span>{toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
