/* global React, ReactDOM */
const { useState: useStateApp, useEffect: useEffectApp, useCallback: useCbApp, useRef: useRefApp } = React;

const STORAGE_KEY = 'mandi.cart.v1';

function loadCart() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? JSON.parse(s) : [];
  } catch { return []; }
}
function saveCart(items) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
}

function App() {
  const [page, setPage] = useStateApp({ name: 'home' });
  const [cart, setCart] = useStateApp(() => loadCart());
  const [cartOpen, setCartOpen] = useStateApp(false);
  const [toast, setToast] = useStateApp({ show: false, msg: '' });
  const toastTimer = useRefApp(null);

  useEffectApp(() => { saveCart(cart); }, [cart]);

  const showToast = useCbApp((msg) => {
    setToast({ show: true, msg });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2200);
  }, []);

  const addToCart = useCbApp((id, qty = 1) => {
    setCart((items) => {
      const existing = items.find((i) => i.id === id);
      if (existing) return items.map((i) => i.id === id ? { ...i, qty: i.qty + qty } : i);
      return [...items, { id, qty }];
    });
    const p = productById(id);
    showToast(`${p?.name} agregado al carrito`);
  }, [showToast]);

  const setQty = useCbApp((id, qty) => {
    if (qty <= 0) {
      setCart((items) => items.filter((i) => i.id !== id));
    } else {
      setCart((items) => items.map((i) => i.id === id ? { ...i, qty } : i));
    }
  }, []);

  const removeFromCart = useCbApp((id) => {
    setCart((items) => items.filter((i) => i.id !== id));
  }, []);

  const navigate = useCbApp((next) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openProduct = useCbApp((id) => {
    navigate({ name: 'product', productId: id });
  }, [navigate]);

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <div className="app">
      <Header page={page} onNavigate={navigate} cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      {page.name === 'home' && (
        <HomePage onNavigate={navigate} onAdd={addToCart} onOpenProduct={openProduct} />
      )}
      {page.name === 'catalog' && (
        <CatalogPage initialCategory={page.category} onNavigate={navigate} onAdd={addToCart} onOpenProduct={openProduct} />
      )}
      {page.name === 'product' && (
        <ProductPage productId={page.productId} onNavigate={navigate} onAdd={addToCart} onOpenCart={() => setCartOpen(true)} onOpenProduct={openProduct} />
      )}
      <Footer />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onQty={setQty}
        onRemove={removeFromCart}
        onNavigate={navigate}
      />
      <Toast message={toast.msg} show={toast.show} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
