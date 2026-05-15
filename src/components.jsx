/* global React */
const { useState, useEffect, useMemo, useRef, useCallback } = React;

// ===== Icons =====
const Icon = {
  arrow: (p) => (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  ),
  cart: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 4h2l2.4 11.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" />
      <circle cx="9" cy="20" r="1.3" /><circle cx="18" cy="20" r="1.3" />
    </svg>
  ),
  search: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
      <circle cx="11" cy="11" r="6" /><path d="m20 20-4-4" />
    </svg>
  ),
  user: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  ),
  heart: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
    </svg>
  ),
  truck: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 6h11v10H3z" /><path d="M14 9h4l3 3v4h-7" />
      <circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" />
    </svg>
  ),
  shield: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3 4 6v6c0 4.5 3.2 8.4 8 9 4.8-.6 8-4.5 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  whatsapp: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 21l1.65-4.5A8 8 0 1 1 8 19.5L3 21Z" /><path d="M9 9.5c0 4 3.5 7 6 7" />
    </svg>
  ),
  spark: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l2.8 2.8M15.7 15.7l2.8 2.8M5.5 18.5l2.8-2.8M15.7 8.3l2.8-2.8" />
    </svg>
  ),
  check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="m5 12 5 5 9-11" />
    </svg>
  ),
  close: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  filter: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  ),
  plus: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14" /></svg>,
  minus: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14" /></svg>,
};

// ===== Helpers =====
const formatMXN = (n) => '$' + Math.round(n).toLocaleString('es-MX') + ' MXN';

const productById = (id) => window.MANDI_PRODUCTS.find((p) => p.id === id);
const categoryById = (id) => window.MANDI_CATEGORIES.find((c) => c.id === id);

// ===== Placeholder image (for products without a real photo) =====
function ProductPlaceholder({ name, bg, weight }) {
  return (
    <div className="prod-placeholder" style={{ background: bg }}>
      <div className="prod-placeholder-text">
        {name}
        {weight && <small>FOTO · {weight}</small>}
      </div>
    </div>
  );
}

// ===== Product image with placeholder fallback =====
function ProductImage({ product, alt }) {
  if (product.img) {
    return <img src={product.img} alt={alt || product.name} loading="lazy" />;
  }
  return <ProductPlaceholder name={product.name} bg={product.bg} weight={product.weight} />;
}

// ===== Header =====
function Header({ page, onNavigate, cartCount, onOpenCart }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand" onClick={() => onNavigate({ name: 'home' })}>
          <div className="brand-mark">m</div>
          <div className="brand-text">
            <span className="brand-name">mandi<span style={{ color: 'var(--cyan)' }}>.</span></span>
            <span className="brand-tag">Oficial Mx</span>
          </div>
        </div>
        <nav className="nav">
          <a className={`nav-link ${page.name === 'home' ? 'is-active' : ''}`} onClick={() => onNavigate({ name: 'home' })}>Inicio</a>
          <a className={`nav-link ${page.name === 'catalog' && !page.category ? 'is-active' : ''}`} onClick={() => onNavigate({ name: 'catalog' })}>Catálogo</a>
          {window.MANDI_CATEGORIES.map((c) => (
            <a key={c.id} className={`nav-link ${page.name === 'catalog' && page.category === c.id ? 'is-active' : ''}`}
               onClick={() => onNavigate({ name: 'catalog', category: c.id })}>
              {c.short}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" title="Buscar"><Icon.search /></button>
          <button className="icon-btn" title="Cuenta"><Icon.user /></button>
          <button className="icon-btn" title="Carrito" onClick={onOpenCart}>
            <Icon.cart />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

function AnnounceBar() {
  return (
    <div className="announce">
      <span className="announce-item"><Icon.truck /> Envío a todo México</span>
      <span className="announce-dot" />
      <span className="announce-item">Envío gratis desde $999 MXN</span>
      <span className="announce-dot" />
      <span className="announce-item">Mayoreo y precios para cafeterías</span>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">mandi<span className="dot">.</span></div>
          <div className="footer-tag">Insumos · Alimentos · Bebidas</div>
          <p className="footer-blurb">
            Insumos premium para tu cafetería, con envío a todo México. Fórmulas listas para servir bebidas que se ven y saben como las de cafetería de especialidad.
          </p>
        </div>
        <div>
          <div className="footer-col-title">Tienda</div>
          <div className="footer-list">
            <a>Catálogo completo</a>
            <a>Frappuccinis</a>
            <a>Bebidas especiales</a>
            <a>Tisanas y café</a>
            <a>Jarabes</a>
            <a>Empaques</a>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Negocios</div>
          <div className="footer-list">
            <a>Precios mayoreo</a>
            <a>Abre tu cafetería</a>
            <a>Recetario Mandi</a>
            <a>Distribuidores</a>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Ayuda</div>
          <div className="footer-list">
            <a>Envíos y entregas</a>
            <a>Devoluciones</a>
            <a>Métodos de pago</a>
            <a>WhatsApp 55 0000 0000</a>
            <a>contacto@mandimx.com</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 Mandi Oficial Mx — Hecho con cariño desde Guadalajara, MX</div>
        <div className="footer-pay">
          <span>VISA</span><span>MC</span><span>AMEX</span><span>OXXO</span><span>MERCADOPAGO</span>
        </div>
      </div>
    </footer>
  );
}

// ===== Product card =====
function ProductCard({ product, onOpen, onAdd }) {
  const cat = categoryById(product.category);
  const sale = product.oldPrice && product.oldPrice > product.price;
  return (
    <article className="prod-card" onClick={() => onOpen(product.id)}>
      <div className="prod-img-wrap">
        <ProductImage product={product} />
        {product.tag && (
          <span className={`prod-tag ${sale ? 'is-sale' : product.tag === 'Nuevo' ? 'is-new' : ''}`}>
            {sale ? '−' + Math.round(100 - (product.price / product.oldPrice) * 100) + '%' : product.tag}
          </span>
        )}
        <button className="prod-fav" onClick={(e) => { e.stopPropagation(); }} title="Favorito">
          <Icon.heart />
        </button>
        <button className="prod-quick" onClick={(e) => { e.stopPropagation(); onAdd(product.id, 1); }}>
          <Icon.plus /> Agregar al carrito
        </button>
      </div>
      <div className="prod-body">
        <span className="prod-cat-label">{cat?.label}</span>
        <h3 className="prod-name">{product.name}</h3>
        <span className="prod-meta">{product.subtitle}</span>
        <div className="prod-price-row">
          <span className="prod-price">{formatMXN(product.price)}</span>
          {product.oldPrice && <span className="prod-price-old">{formatMXN(product.oldPrice)}</span>}
        </div>
      </div>
    </article>
  );
}

// Export to global so other files can use them
Object.assign(window, { Icon, formatMXN, productById, categoryById, ProductPlaceholder, ProductImage, Header, AnnounceBar, Footer, ProductCard });
