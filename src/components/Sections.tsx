import { motion } from 'framer-motion'
import { ArrowRight, Facebook, Hand, Instagram, Leaf, Star, TreePine, Truck } from 'lucide-react'
import { categories, products, type Product } from '../data'

const reveal = {
  hidden: { opacity: 0, y: 35 },
  show: { opacity: 1, y: 0 },
}

export function About() {
  return (
    <section className="about section-light" id="about">
      <div className="section-shell about-grid">
        <motion.div className="about-visual reveal" variants={reveal}>
          <span className="section-number">01 — Notre intention</span>
          <h2>Simplifier la vie<br />avec des <em>formes douces.</em></h2>
          <div className="about-image organic-image" data-cursor="large">
            <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1100&auto=format&fit=crop" alt="Canapé beige aux lignes douces" />
            <span className="material-note">Linéa bouclé<br />Écru naturel</span>
          </div>
        </motion.div>
        <motion.div className="about-copy reveal" variants={reveal}>
          <p className="lead">Nous créons plus que des meubles. Nous imaginons des refuges discrets qui rendent chaque jour plus facile, plus doux et plus confortable.</p>
          <p>Des fauteuils cosy, des canapés moelleux et des pièces dans lesquelles vous avez envie de vous lover — tout pour que vous vous reposiez vraiment.</p>
          <div className="about-divider" />
          <h3>Découvrez la collection<br /><span>simple&amp;soft</span></h3>
          <a href="#categories" className="text-link">Explorer nos essentiels <ArrowRight size={18} /></a>
        </motion.div>
      </div>
    </section>
  )
}

export function Categories() {
  return (
    <section className="categories section-light" id="categories">
      <div className="section-shell">
        <div className="section-heading reveal">
          <div>
            <span className="section-number">02 — Par envies</span>
            <h2>Nos essentiels</h2>
          </div>
          <p>Trois façons de s'installer,<br />une même sensation d'évidence.</p>
        </div>
        <div className="category-grid stagger-grid">
          {categories.map((category, index) => (
            <motion.article
              className={`category-card stagger-child category-${index + 1}`}
              key={category.name}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.35 }}
            >
              <a href="#shop" className="category-image" data-cursor="large" aria-label={`Découvrir ${category.name}`}>
                <img src={category.image} alt={category.name} />
                <span className="category-index">0{index + 1}</span>
                <span className="shop-pill">Shop <ArrowRight size={15} /></span>
              </a>
              <div className="category-copy">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

const secretProducts = [
  { name: 'Verta', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=500&auto=format&fit=crop' },
  { name: 'Cresta', image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=500&auto=format&fit=crop' },
  { name: 'Perra', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=500&auto=format&fit=crop' },
]

function Marquee() {
  const text = 'COLLECTION SECRÈTE · QUANTITÉ LIMITÉE // '
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track"><span>{text.repeat(5)}</span><span>{text.repeat(5)}</span></div>
    </div>
  )
}

export function SecretCollection() {
  return (
    <section className="secret" id="secret">
      <Marquee />
      <div className="section-shell secret-grid">
        <div className="secret-image reveal" data-cursor="large">
          <img src="https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1000&auto=format&fit=crop" alt="Pièce de la collection secrète Simply" />
          <span className="secret-stamp">8<br /><small>pièces</small></span>
        </div>
        <div className="secret-copy reveal">
          <span className="section-number">03 — Édition confidentielle</span>
          <h2>Asseyez-vous.<br />Allongez-vous.<br /><em>Reposez-vous.</em></h2>
          <h3>Collection secrète par Erick Law</h3>
          <p>Une collaboration entre Simply et le designer basé à Reykjavik. Huit pièces pour la relaxation, la tranquillité et le confort — disponibles en commande exclusive.</p>
          <a className="button-cream" href="#shop">Accéder à l'édition <ArrowRight size={17} /></a>
          <div className="secret-products stagger-grid">
            {secretProducts.map((product) => (
              <a href="#shop" className="secret-product stagger-child" key={product.name}>
                <img src={product.image} alt={product.name} />
                <span>{product.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  )
}

type ProductsProps = {
  onAdd: (product: Product) => void
}

export function Products({ onAdd }: ProductsProps) {
  return (
    <section className="products" id="shop">
      <div className="section-shell">
        <div className="product-heading reveal">
          <span>Simply sélectionne</span>
          <h2>Les préférés,<br /><em>tout naturellement.</em></h2>
          <p>Des pièces tactiles, généreuses et pensées pour traverser les années.</p>
        </div>
        <div className="product-grid stagger-grid">
          {products.map((product, index) => (
            <motion.article className="product-card stagger-child" key={product.id} whileHover={{ y: -8 }}>
              <div className="product-image" data-cursor="large">
                <img src={product.image} alt={product.name} />
                <span className="product-count">0{index + 1}</span>
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <button type="button" onClick={() => onAdd(product)}>Ajouter <span>+</span></button>
              </div>
              <div className="product-info">
                <div><p>{product.category}</p><h3>{product.name}</h3></div>
                <strong>{product.price.toLocaleString('fr-FR')} €</strong>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

const features = [
  { icon: TreePine, title: 'Bois certifié', text: 'Des essences tracées, choisies au plus près de nos ateliers.' },
  { icon: Hand, title: 'Geste artisanal', text: 'Chaque courbe est façonnée et vérifiée par des mains expertes.' },
  { icon: Truck, title: 'Livraison douce', text: 'Emballages réduits et tournées optimisées jusqu’à votre salon.' },
]

export function Values() {
  return (
    <section className="values section-light" id="sustainability">
      <div className="section-shell">
        <div className="values-heading reveal">
          <span className="section-number">04 — Prendre soin</span>
          <h2>Conçu pour durer.<br /><em>Et pour être aimé.</em></h2>
        </div>
        <div className="features-grid stagger-grid">
          {features.map(({ icon: Icon, title, text }, index) => (
            <article className="feature-card stagger-child" key={title}>
              <div className="feature-icon"><Icon size={27} strokeWidth={1.5} /><span>0{index + 1}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="values-note reveal">
          <Leaf size={20} />
          <p>Réparer avant de remplacer — notre service Simply Care vous accompagne toute la vie du meuble.</p>
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  { quote: 'Le Koda a changé le rythme du salon. On s’y pose pour cinq minutes, on y reste tout l’après-midi.', name: 'Camille R.', place: 'Lyon' },
  { quote: 'Des matières encore plus belles en vrai, une livraison délicate et surtout un canapé incroyablement doux.', name: 'Louise & Marc', place: 'Nantes' },
  { quote: 'Enfin un design qui ne choisit pas entre confort et élégance. Ma chaise Verta va partout.', name: 'Éléonore D.', place: 'Paris' },
]

export function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-shell">
        <div className="testimonials-heading reveal">
          <span>Quelques mots doux</span>
          <h2>Ils vivent Simply.</h2>
        </div>
        <div className="testimonial-grid stagger-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial stagger-child" key={testimonial.name}>
              <div className="stars" aria-label="5 étoiles">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={15} fill="currentColor" />)}</div>
              <blockquote>“{testimonial.quote}”</blockquote>
              <div><strong>{testimonial.name}</strong><span>{testimonial.place}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand"><span className="brand-mark">S</span><span>Simply</span></a>
            <h2>Des objets simples.<br />Une vie plus douce.</h2>
            <p>Mobilier contemporain conçu entre Copenhague, Paris et les moments où l’on ne fait rien.</p>
          </div>
          <div className="footer-links">
            <div><h3>Boutique</h3><a href="#categories">Fauteuils</a><a href="#categories">Chaises</a><a href="#categories">Canapés</a><a href="#secret">Éditions</a></div>
            <div><h3>Simply</h3><a href="#about">Notre histoire</a><a href="#sustainability">Savoir-faire</a><a href="#sustainability">Livraison</a><a href="mailto:bonjour@simply.fr">Nous écrire</a></div>
            <div><h3>Suivre</h3><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={15} />Instagram</a><a href="https://facebook.com" target="_blank" rel="noreferrer"><Facebook size={15} />Facebook</a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Simply Furniture</p>
          <p>Conçu avec calme &amp; intention</p>
          <div><a href="#top">Confidentialité</a><a href="#top">Mentions légales</a></div>
        </div>
      </div>
    </footer>
  )
}
