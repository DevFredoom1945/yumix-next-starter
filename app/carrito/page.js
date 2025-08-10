'use client'
'use client';
export const dynamic = 'force-dynamic';
import { useEffect, useMemo, useState } from 'react';
import { products } from '@/lib/data';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function Carrito() {
  const params = useSearchParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart') || '[]');
    setItems(stored);
  }, []);

  useEffect(() => {
    const add = params.get('add');
    if (add) {
      const product = products.find(p => p.slug === add);
      if (product) {
        setItems(prev => {
          const next = [...prev, { slug: product.slug, price: product.price, name: product.name }];
          localStorage.setItem('cart', JSON.stringify(next));
          return next;
        });
      }
    }
  }, [params]);

  const total = useMemo(() => items.reduce((s, it) => s + it.price, 0), [items]);

  return (
    <section>
      <h1 style={{fontSize:24}}>Carrito</h1>
      {items.length === 0 ? (
        <p>Tu carrito está vacío. <Link href="/catalogo">Ir al catálogo</Link></p>
      ) : (
        <>
          <ul>
            {items.map((it, i) => (
              <li key={i}>{it.name} — ${it.price.toLocaleString('es-CO')}</li>
            ))}
          </ul>
          <p><strong>Total:</strong> ${total.toLocaleString('es-CO')}</p>
          <form action="/checkout" method="GET">
            <button type="submit" style={{padding:'10px 16px', borderRadius:10, border:'1px solid #ddd', cursor:'pointer'}}>Proceder al pago (demo)</button>
          </form>
        </>
      )}
    </section>
  );
}
