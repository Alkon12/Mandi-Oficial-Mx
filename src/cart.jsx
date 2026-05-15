/* global React */
const { useState: useStateCart, useEffect: useEffectCart, useMemo: useMemoCart } = React;

// ===== Cart Drawer =====
function CartDrawer({ open, items, onClose, onQty, onRemove, onNavigate }) {
  const subtotal = items.reduce((s, it) => s + it.qty * (productById(it.id)?.price || 0), 0);
  const shippingThreshold = 999;
  const shippingPct = Math.min(100, (subtotal / shippingThreshold) * 100);
  const remaining = Math.max(0, shippingThreshold - subtotal);
  const shipping = subtotal === 0 ? 0 : subtotal >= shippingThreshold ? 0 : 149;
  const total = subtotal + shipping;

  useEffectCart(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <React.Fragment>
      <div className={`cart-overlay ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="cart-head">
          <div className="cart-title">Tu pedido <small>({items.reduce((s, it) => s + it.qty, 0)})</small></div>
          <button className="icon-btn cart-close" onClick={onClose}><Icon.close /></button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon"><Icon.cart /></div>
              <div className="cart-empty-title">Tu carrito está vacío</div>
              <div className="cart-empty-text">Explora el catálogo y arma tu pedido para tu cafetería.</div>
              <button className="btn btn-purple" style={{ marginTop: 20 }} onClick={() => { onClose(); onNavigate({ name: 'catalog' }); }}>
                Ver catálogo <Icon.arrow />
              </button>
            </div>
          ) : (
            items.map((it) => {
              const p = productById(it.id);
              if (!p) return null;
              return (
                <div className="cart-item" key={it.id}>
                  <div className="cart-item-img">
                    <ProductImage product={p} />
                  </div>
                  <div className="cart-item-body">
                    <div>
                      <div className="cart-item-name">{p.name}</div>
                      <div className="cart-item-meta">{p.subtitle}</div>
                    </div>
                    <div className="cart-item-controls">
                      <div className="cart-qty">
                        <button onClick={() => onQty(it.id, it.qty - 1)} aria-label="Menos">−</button>
                        <span>{it.qty}</span>
                        <button onClick={() => onQty(it.id, it.qty + 1)} aria-label="Más">+</button>
                      </div>
                    </div>
                  </div>
                  <div className="cart-item-right">
                    <div className="cart-item-price">{formatMXN(p.price * it.qty)}</div>
                    <button className="cart-item-remove" onClick={() => onRemove(it.id)}>Quitar</button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-foot">
            <div className="cart-shipping-text">
              {remaining > 0 ? (
                <span>Te faltan <strong>{formatMXN(remaining)}</strong> para envío gratis</span>
              ) : (
                <span><strong>¡Ya tienes envío gratis!</strong> 🎉</span>
              )}
              <span>{Math.round(shippingPct)}%</span>
            </div>
            <div className="cart-shipping-bar">
              <div className="cart-shipping-bar-fill" style={{ width: shippingPct + '%' }} />
            </div>
            <div className="cart-summary">
              <div className="cart-summary-row"><span>Subtotal</span><span>{formatMXN(subtotal)}</span></div>
              <div className="cart-summary-row"><span>Envío</span><span>{shipping === 0 ? 'Gratis' : formatMXN(shipping)}</span></div>
              <div className="cart-summary-row is-total">
                <span>Total</span>
                <span className="num">{formatMXN(total)}</span>
              </div>
            </div>
            <button className="btn btn-purple btn-lg btn-block cart-checkout">
              Ir a pagar <Icon.arrow />
            </button>
          </div>
        )}
      </aside>
    </React.Fragment>
  );
}

// ===== Toast =====
function Toast({ message, show }) {
  return (
    <div className={`toast ${show ? 'is-show' : ''}`}>
      <Icon.check /> {message}
    </div>
  );
}

Object.assign(window, { CartDrawer, Toast });
