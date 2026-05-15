/* global React */
const { useState: useStateP, useMemo: useMemoP, useEffect: useEffectP } = React;

// ====================================================================
// HOME PAGE
// ====================================================================
function HomePage({ onNavigate, onAdd, onOpenProduct }) {
  const cats = window.MANDI_CATEGORIES;
  const products = window.MANDI_PRODUCTS;
  const featured = useMemoP(() => [
    productById('frap-moka-15'),
    productById('taro-1kg'),
    productById('sakura-edicion'),
    productById('caramel-macchiato'),
    productById('tisana-mango-maracuya'),
    productById('matcha-1kg'),
    productById('jarabe-caramelo'),
    productById('vasos-16oz'),
  ].filter(Boolean), []);

  // Calculator state
  const [calcSize, setCalcSize] = useStateP(1500); // g
  const [calcOunces, setCalcOunces] = useStateP(16);
  // 50g of base per 16oz drink (industry-typical for frappuccino bases)
  const gramsPerDrink = (calcOunces / 16) * 50;
  const drinks = Math.floor(calcSize / gramsPerDrink);
  const pricePerDrink = 549 / drinks; // assumes Moka 1.5kg

  return (
    <React.Fragment>
      <AnnounceBar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div>
              <span className="hero-eyebrow">Insumos para cafetería · Envío a todo México</span>
              <h1 className="hero-headline">
                La base de cada bebida<br />
                que <em>tu cafetería</em><br />
                quiere servir<span className="dot">.</span>
              </h1>
              <p className="hero-sub">
                Polvos, jarabes y empaques listos para servir frappés, bobas, tisanas y bebidas de temporada con la consistencia y el sabor de cafetería de especialidad — directo a tu puerta en 2 a 4 días hábiles.
              </p>
              <div className="hero-cta">
                <button className="btn" onClick={() => onNavigate({ name: 'catalog' })}>
                  Comprar ahora <Icon.arrow />
                </button>
                <button className="btn btn-ghost" onClick={() => onOpenProduct('frap-moka-15')}>
                  Ver más vendido
                </button>
              </div>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">+850</div>
                <div className="hero-stat-label">Cafeterías clientes</div>
              </div>
              <div>
                <div className="hero-stat-num">32</div>
                <div className="hero-stat-label">Estados con envío</div>
              </div>
              <div>
                <div className="hero-stat-num">2–4d</div>
                <div className="hero-stat-label">Tiempo de entrega</div>
              </div>
            </div>
          </div>
          <div className="hero-feature">
            <div className="hero-feature-img" style={{ background: '#7A4FA0' }}>
              <span className="hero-feature-tag"><span className="pulse" /> Producto del mes</span>
              <img src="assets/mandi-taro.jpg" alt="Mandi Taro Premium" />
            </div>
            <div className="hero-feature-meta">
              <div>
                <div className="hero-feature-meta-title">Taro Premium 1 kg</div>
                <div className="hero-feature-meta-sub">Rinde ≈ 20 frappés · $429 MXN</div>
              </div>
              <button className="btn btn-purple" onClick={() => onOpenProduct('taro-1kg')}>
                Ver producto <Icon.arrow />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Compra por categoría</div>
            <h2 className="section-title">Todo lo que tu barra<br /><em>necesita</em>, en un solo lugar.</h2>
          </div>
          <a className="section-link" onClick={() => onNavigate({ name: 'catalog' })}>Ver catálogo completo <Icon.arrow /></a>
        </div>
        <div className="cat-strip">
          {cats.map((c, i) => {
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <div className="cat-card" key={c.id} onClick={() => onNavigate({ name: 'catalog', category: c.id })}>
                <div className="cat-card-num">0{i + 1}</div>
                <div className="cat-card-arrow"><Icon.arrow /></div>
                <div>
                  <h3 className="cat-card-name">{c.label}</h3>
                  <div className="cat-card-count">{count} producto{count !== 1 ? 's' : ''}</div>
                </div>
                <div className="cat-card-swatch" style={{ background: c.accent }} />
              </div>
            );
          })}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, repeat) => (
            <React.Fragment key={repeat}>
              <span className="marquee-item">Insumos para cafetería</span>
              <span className="marquee-dot" />
              <span className="marquee-item">Envío a <em>todo México</em></span>
              <span className="marquee-dot" />
              <span className="marquee-item">Mayoreo disponible</span>
              <span className="marquee-dot" />
              <span className="marquee-item">Grado <em>profesional</em></span>
              <span className="marquee-dot" />
              <span className="marquee-item">Recetario incluido</span>
              <span className="marquee-dot" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* FEATURED PRODUCTS */}
      <section className="section">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Lo más pedido</div>
            <h2 className="section-title">Bestsellers de las<br /><em>cafeterías</em> Mandi.</h2>
          </div>
          <a className="section-link" onClick={() => onNavigate({ name: 'catalog' })}>Ver todos <Icon.arrow /></a>
        </div>
        <div className="prod-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={onOpenProduct} onAdd={onAdd} />
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="story">
          <div className="story-visual">
            <div className="story-logo-circle">m</div>
            <div className="story-tags">
              <span className="story-tag">Hecho en México 🇲🇽</span>
              <span className="story-tag">Sin saborizantes raros</span>
              <span className="story-tag">Formulado para barra</span>
            </div>
          </div>
          <div className="story-body">
            <div className="section-eyebrow">Sobre Mandi</div>
            <h2 className="story-headline">
              Nacimos en la barra,<br />
              no en un <em>laboratorio</em>.
            </h2>
            <p className="story-text">
              Mandi empezó como una mini cafetería en Guadalajara. Nos cansamos de probar bases que se cortaban en la licuadora, jarabes que se cristalizaban en la bomba y empaques que se deformaban al transporte.
            </p>
            <p className="story-text">
              Así que las hicimos nosotros. Hoy enviamos los mismos insumos que usamos en nuestra barra a más de 850 cafeterías en los 32 estados — con recetario, soporte por WhatsApp y precios pensados para que tu negocio crezca.
            </p>
            <div className="story-bullets">
              <div className="story-bullet">
                <div className="story-bullet-num">01</div>
                <div>
                  <div className="story-bullet-title">Probado en barra real</div>
                  <div className="story-bullet-text">Cada fórmula la usamos primero en nuestra cafetería durante meses.</div>
                </div>
              </div>
              <div className="story-bullet">
                <div className="story-bullet-num">02</div>
                <div>
                  <div className="story-bullet-title">Etiquetas honestas</div>
                  <div className="story-bullet-text">Listado completo de ingredientes y cumplimos con la NOM-051.</div>
                </div>
              </div>
              <div className="story-bullet">
                <div className="story-bullet-num">03</div>
                <div>
                  <div className="story-bullet-title">Soporte humano</div>
                  <div className="story-bullet-text">Asesoría real por WhatsApp — recetas, costeo y dudas técnicas.</div>
                </div>
              </div>
              <div className="story-bullet">
                <div className="story-bullet-num">04</div>
                <div>
                  <div className="story-bullet-title">Precios mayoreo</div>
                  <div className="story-bullet-text">Descuentos desde 6 piezas. Cotización empresarial en 24 hrs.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="section-narrow">
        <div className="calc">
          <div>
            <div className="calc-eyebrow">Calculadora de costo</div>
            <h3 className="calc-title">¿Cuántas bebidas salen<br />de una bolsa Mandi?</h3>
            <p className="calc-text">
              Calcula el rendimiento y costo por bebida para tu menú. Basado en una porción estándar de 50 g por 16 oz — el mismo gramaje que usamos en nuestra cafetería.
            </p>
          </div>
          <div className="calc-controls">
            <div className="calc-row">
              <label className="calc-label"><span>Tamaño de bolsa</span><span>{calcSize === 1500 ? '1.5 kg' : calcSize + ' g'}</span></label>
              <input type="range" className="calc-slider" min="250" max="2000" step="250" value={calcSize} onChange={(e) => setCalcSize(+e.target.value)} />
            </div>
            <div className="calc-row">
              <label className="calc-label"><span>Tamaño de vaso</span><span>{calcOunces} oz</span></label>
              <input type="range" className="calc-slider" min="8" max="24" step="2" value={calcOunces} onChange={(e) => setCalcOunces(+e.target.value)} />
            </div>
            <div className="calc-result">
              <div>
                <div className="calc-result-num">{drinks}</div>
                <div className="calc-result-label">Bebidas por bolsa</div>
              </div>
              <div>
                <div className="calc-result-num">${pricePerDrink.toFixed(2)}</div>
                <div className="calc-result-label">Costo por bebida (insumo)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST FEATURES */}
      <section className="section">
        <div className="features">
          <div className="feature">
            <div className="feature-ico"><Icon.truck /></div>
            <div className="feature-title">Envío a todo México</div>
            <div className="feature-text">Llegamos a los 32 estados en 2 a 4 días hábiles vía DHL, Estafeta y Paquete Express.</div>
          </div>
          <div className="feature">
            <div className="feature-ico"><Icon.shield /></div>
            <div className="feature-title">Calidad premium</div>
            <div className="feature-text">Fórmulas grado profesional. Probadas en barra antes de salir a venta.</div>
          </div>
          <div className="feature">
            <div className="feature-ico"><Icon.whatsapp /></div>
            <div className="feature-title">Soporte por WhatsApp</div>
            <div className="feature-text">Asesoría real para tu menú, recetas y costeo — sin chatbots.</div>
          </div>
          <div className="feature">
            <div className="feature-ico"><Icon.spark /></div>
            <div className="feature-title">Mayoreo</div>
            <div className="feature-text">Descuentos desde 6 piezas. Cotización para tu cafetería en 24 hrs.</div>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}

// ====================================================================
// CATALOG PAGE
// ====================================================================
function CatalogPage({ initialCategory, onNavigate, onAdd, onOpenProduct }) {
  const [activeCat, setActiveCat] = useStateP(initialCategory || 'all');
  const [sort, setSort] = useStateP('relevance');
  const [minPrice, setMinPrice] = useStateP('');
  const [maxPrice, setMaxPrice] = useStateP('');
  const [activeTags, setActiveTags] = useStateP(new Set());

  useEffectP(() => { setActiveCat(initialCategory || 'all'); }, [initialCategory]);

  const allProducts = window.MANDI_PRODUCTS;
  const cats = window.MANDI_CATEGORIES;

  const tags = useMemoP(() => {
    const t = new Set();
    allProducts.forEach((p) => p.tag && t.add(p.tag));
    return Array.from(t);
  }, []);

  const filtered = useMemoP(() => {
    let list = allProducts.slice();
    if (activeCat !== 'all') list = list.filter((p) => p.category === activeCat);
    if (minPrice) list = list.filter((p) => p.price >= +minPrice);
    if (maxPrice) list = list.filter((p) => p.price <= +maxPrice);
    if (activeTags.size > 0) list = list.filter((p) => p.tag && activeTags.has(p.tag));
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }
    return list;
  }, [activeCat, sort, minPrice, maxPrice, activeTags]);

  const toggleTag = (t) => {
    const next = new Set(activeTags);
    next.has(t) ? next.delete(t) : next.add(t);
    setActiveTags(next);
  };

  const activeCatObj = cats.find((c) => c.id === activeCat);
  const pageTitle = activeCatObj ? activeCatObj.label : 'Todo el catálogo';
  const pageSub = activeCatObj
    ? `Productos de la línea ${activeCatObj.label.toLowerCase()} — listos para enviar a todo México.`
    : 'Polvos, jarabes y empaques para tu cafetería. Filtros por categoría, precio y atributos.';

  return (
    <React.Fragment>
      <AnnounceBar />

      <div className="catalog-header">
        <div className="crumbs">
          <a onClick={() => onNavigate({ name: 'home' })}>Inicio</a>
          <span className="sep">/</span>
          <a onClick={() => { setActiveCat('all'); onNavigate({ name: 'catalog' }); }}>Catálogo</a>
          {activeCatObj && (<React.Fragment><span className="sep">/</span><span>{activeCatObj.label}</span></React.Fragment>)}
        </div>
        <h1 className="cat-pagetitle">{activeCatObj ? <React.Fragment><em>{pageTitle.split(' ')[0]}</em> {pageTitle.split(' ').slice(1).join(' ')}</React.Fragment> : <React.Fragment>Todo el <em>catálogo</em></React.Fragment>}</h1>
        <p className="cat-pagesub">{pageSub}</p>
        <div className="cat-bar">
          <div className="cat-count"><strong>{filtered.length}</strong> producto{filtered.length !== 1 ? 's' : ''}{activeCatObj ? ` en ${activeCatObj.label.toLowerCase()}` : ''}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>Ordenar:</span>
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="relevance">Más relevantes</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="name">Nombre A–Z</option>
            </select>
          </div>
        </div>
      </div>

      <div className="catalog-layout">
        <aside className="filters-panel">
          <div className="filter-block">
            <div className="filter-title">Categoría</div>
            <div className="filter-options">
              <div className={`filter-opt ${activeCat === 'all' ? 'is-active' : ''}`} onClick={() => { setActiveCat('all'); onNavigate({ name: 'catalog' }); }}>
                <span>Todos</span>
                <span className="filter-opt-count">{allProducts.length}</span>
              </div>
              {cats.map((c) => {
                const count = allProducts.filter((p) => p.category === c.id).length;
                return (
                  <div key={c.id} className={`filter-opt ${activeCat === c.id ? 'is-active' : ''}`} onClick={() => { setActiveCat(c.id); onNavigate({ name: 'catalog', category: c.id }); }}>
                    <span>{c.label}</span>
                    <span className="filter-opt-count">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="filter-block">
            <div className="filter-title">Precio (MXN)</div>
            <div className="range-row">
              <input type="number" className="range-input" placeholder="Mín" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
              <input type="number" className="range-input" placeholder="Máx" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </div>
          </div>

          <div className="filter-block">
            <div className="filter-title">Etiquetas</div>
            <div className="tag-chips">
              {tags.map((t) => (
                <span key={t} className={`tag-chip ${activeTags.has(t) ? 'is-active' : ''}`} onClick={() => toggleTag(t)}>{t}</span>
              ))}
            </div>
          </div>

          {(activeCat !== 'all' || minPrice || maxPrice || activeTags.size > 0) && (
            <div className="filter-block">
              <button className="btn btn-ghost btn-block" onClick={() => { setActiveCat('all'); setMinPrice(''); setMaxPrice(''); setActiveTags(new Set()); onNavigate({ name: 'catalog' }); }}>
                Limpiar filtros
              </button>
            </div>
          )}
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div style={{ padding: 60, textAlign: 'center', background: 'var(--cream-2)', borderRadius: 'var(--radius)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: 0 }}>No hay productos con esos filtros</h3>
              <p style={{ color: 'var(--muted)', marginTop: 8 }}>Prueba quitando algunos filtros o explorar otras categorías.</p>
            </div>
          ) : (
            <div className="prod-grid is-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} onOpen={onOpenProduct} onAdd={onAdd} />)}
            </div>
          )}
        </div>
      </div>
    </React.Fragment>
  );
}

// ====================================================================
// PRODUCT PAGE
// ====================================================================
function ProductPage({ productId, onNavigate, onAdd, onOpenCart, onOpenProduct }) {
  const p = productById(productId);
  const [qty, setQty] = useStateP(1);
  const [imgIdx, setImgIdx] = useStateP(0);

  useEffectP(() => { setQty(1); setImgIdx(0); window.scrollTo({ top: 0, behavior: 'instant' }); }, [productId]);

  if (!p) return <div style={{ padding: 80, textAlign: 'center' }}>Producto no encontrado.</div>;

  const cat = categoryById(p.category);
  const sale = p.oldPrice && p.oldPrice > p.price;
  const pairs = (p.pairs || []).map(productById).filter(Boolean);

  // Build 4 "gallery views" for the product — main + 3 secondary tones
  const galleryViews = [p, p, p, p];

  return (
    <React.Fragment>
      <AnnounceBar />
      <div className="product-page">
        <div className="crumbs" style={{ marginBottom: 0, marginTop: 24 }}>
          <a onClick={() => onNavigate({ name: 'home' })}>Inicio</a>
          <span className="sep">/</span>
          <a onClick={() => onNavigate({ name: 'catalog' })}>Catálogo</a>
          <span className="sep">/</span>
          <a onClick={() => onNavigate({ name: 'catalog', category: p.category })}>{cat?.label}</a>
          <span className="sep">/</span>
          <span style={{ color: 'var(--ink)' }}>{p.name}</span>
        </div>

        <div className="product-grid">
          <div className="product-gallery">
            <div className="product-gallery-main" style={{ background: p.bg }}>
              <ProductImage product={p} />
            </div>
            <div className="product-gallery-thumbs">
              {galleryViews.map((g, i) => (
                <div key={i} className={`product-thumb ${imgIdx === i ? 'is-active' : ''}`} onClick={() => setImgIdx(i)} style={{ background: g.bg }}>
                  <ProductImage product={g} />
                </div>
              ))}
            </div>
          </div>

          <div className="product-info">
            <span className="product-eyebrow">{cat?.label}{p.tag ? ` · ${p.tag}` : ''}</span>
            <h1 className="product-title">{p.name}</h1>
            <div className="product-subtitle">{p.subtitle}</div>

            <div className="product-price-block">
              <span className="product-price">{formatMXN(p.price)}</span>
              {p.oldPrice && <span className="product-price-old">{formatMXN(p.oldPrice)}</span>}
              {sale && <span className="product-save">−{Math.round(100 - (p.price / p.oldPrice) * 100)}%</span>}
            </div>

            <p className="product-desc">{p.desc}</p>

            <div className="product-yields">
              <div className="yield-card">
                <div className="yield-card-label">Contenido</div>
                <div className="yield-card-value">{p.weight}</div>
              </div>
              <div className="yield-card">
                <div className="yield-card-label">Rinde</div>
                <div className="yield-card-value">{p.yields}</div>
              </div>
            </div>

            <div className="qty-row">
              <div className="qty-stepper">
                <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}><Icon.minus /></button>
                <span className="qty-val">{qty}</span>
                <button className="qty-btn" onClick={() => setQty(qty + 1)}><Icon.plus /></button>
              </div>
              <button className="btn btn-purple btn-lg btn-block" onClick={() => { onAdd(p.id, qty); }}>
                <Icon.cart /> Agregar al carrito — {formatMXN(p.price * qty)}
              </button>
            </div>

            <div className="product-secondary">
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { onAdd(p.id, qty); onOpenCart(); }}>
                Comprar ahora <Icon.arrow />
              </button>
              <button className="icon-btn" title="Guardar"><Icon.heart /></button>
            </div>

            <div className="product-trust">
              <div className="trust-row">
                <Icon.truck />
                <div className="trust-row-text"><strong>Envío a todo México · 2–4 días hábiles</strong><span>Gratis en pedidos desde $999 MXN</span></div>
              </div>
              <div className="trust-row">
                <Icon.shield />
                <div className="trust-row-text"><strong>Calidad premium garantizada</strong><span>Si no te gusta, te devolvemos tu dinero en los primeros 7 días</span></div>
              </div>
              <div className="trust-row">
                <Icon.whatsapp />
                <div className="trust-row-text"><strong>Asesoría por WhatsApp</strong><span>Recetario, costeo y dudas técnicas — respuesta en menos de 1 hr</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Pairs well with */}
        {pairs.length > 0 && (
          <section className="section" style={{ padding: '64px 0 0' }}>
            <div className="section-head">
              <div>
                <div className="section-eyebrow">Combina perfecto con</div>
                <h2 className="section-title">Completa tu <em>barra</em>.</h2>
              </div>
            </div>
            <div className="prod-grid">
              {pairs.map((pp) => <ProductCard key={pp.id} product={pp} onOpen={onOpenProduct} onAdd={onAdd} />)}
            </div>
          </section>
        )}
      </div>
    </React.Fragment>
  );
}

Object.assign(window, { HomePage, CatalogPage, ProductPage });
