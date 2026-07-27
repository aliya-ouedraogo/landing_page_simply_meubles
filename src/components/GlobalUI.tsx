import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { Menu, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import type { Product } from '../data'

type HeaderProps = {
  cartCount: number
  onCartOpen: () => void
}

export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const smoothX = useSpring(x, { stiffness: 450, damping: 35 })
  const smoothY = useSpring(y, { stiffness: 450, damping: 35 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      const target = event.target as HTMLElement
      setActive(Boolean(target.closest('a, button, [data-cursor="large"]')))
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor"
      style={{ left: smoothX, top: smoothY }}
      animate={{ width: active ? 38 : 10, height: active ? 38 : 10 }}
      transition={{ duration: 0.18 }}
    />
  )
}

export function Header({ cartCount, onCartOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeAndGo = () => setMenuOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <a className="brand" href="#top" aria-label="Simply, retour en haut">
          <span className="brand-mark">S</span>
          <span>Simply</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#about">À propos</a>
          <a href="#categories">Catalogue</a>
          <a href="#secret">Éditions</a>
          <a href="#sustainability">Nos valeurs</a>
        </nav>

        <div className="nav-actions">
          <button className="cart-button" type="button" onClick={onCartOpen} aria-label={`Ouvrir le panier, ${cartCount} articles`}>
            <ShoppingBag size={20} strokeWidth={1.8} />
            <span className="cart-badge">{cartCount}</span>
          </button>
          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <a href="#about" onClick={closeAndGo}>À propos</a>
            <a href="#categories" onClick={closeAndGo}>Catalogue</a>
            <a href="#secret" onClick={closeAndGo}>Éditions</a>
            <a href="#sustainability" onClick={closeAndGo}>Nos valeurs</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

type CartDrawerProps = {
  open: boolean
  items: Product[]
  onClose: () => void
  onRemove: (index: number) => void
  onAddOne: (product: Product) => void
}

export function CartDrawer({ open, items, onClose, onRemove, onAddOne }: CartDrawerProps) {
  const grouped = items.reduce<Record<string, { product: Product; count: number; indexes: number[] }>>((acc, product, index) => {
    if (!acc[product.id]) acc[product.id] = { product, count: 0, indexes: [] }
    acc[product.id].count += 1
    acc[product.id].indexes.push(index)
    return acc
  }, {})
  const total = items.reduce((sum, item) => sum + item.price, 0)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="drawer-backdrop"
            aria-label="Fermer le panier"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            aria-label="Votre panier"
          >
            <div className="drawer-head">
              <div>
                <p className="eyebrow">Votre sélection</p>
                <h2>Panier <span>({items.length})</span></h2>
              </div>
              <button type="button" onClick={onClose} aria-label="Fermer"><X /></button>
            </div>

            <div className="drawer-items">
              {items.length === 0 ? (
                <div className="empty-cart">
                  <span><ShoppingBag size={28} /></span>
                  <h3>Votre panier prend son temps.</h3>
                  <p>Choisissez une pièce douce, pensée pour rester.</p>
                  <button type="button" className="button-primary" onClick={onClose}>Découvrir les pièces</button>
                </div>
              ) : Object.values(grouped).map(({ product, count, indexes }) => (
                <div className="drawer-item" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div className="drawer-item-copy">
                    <div>
                      <p>{product.category}</p>
                      <h3>{product.name}</h3>
                    </div>
                    <strong>{product.price.toLocaleString('fr-FR')} €</strong>
                    <div className="quantity-row">
                      <div className="quantity">
                        <button type="button" onClick={() => onRemove(indexes[indexes.length - 1])} aria-label="Retirer une unité"><Minus size={14} /></button>
                        <span>{count}</span>
                        <button type="button" onClick={() => onAddOne(product)} aria-label="Ajouter une unité"><Plus size={14} /></button>
                      </div>
                      <button className="remove-button" type="button" onClick={() => indexes.slice().reverse().forEach(onRemove)} aria-label="Supprimer l'article"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className="drawer-footer">
                <div className="subtotal"><span>Sous-total</span><strong>{total.toLocaleString('fr-FR')} €</strong></div>
                <p>Livraison offerte en France dès 800 €.</p>
                <button type="button" className="checkout-button" onClick={() => alert('Merci ! Le paiement sera bientôt disponible.')}>Finaliser ma commande</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
