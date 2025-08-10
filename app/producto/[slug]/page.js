import { products } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function Producto({ params }) {
  const item = products.find(p => p.slug === params.slug);
  if (!item) return notFound();

  return (
    <section>
      <h1 style={{fontSize:24}}>{item.name}</h1>
      <p style={{color:'#444'}}>Precio: ${item.price.toLocaleString('es-CO')}</p>
      <p style={{maxWidth:620}}>{item.description}</p>
      <form action="/carrito" method="GET">
        <input type="hidden" name="add" value={item.slug} />
        <button type="submit" style={{padding:'10px 16px', borderRadius:10, border:'1px solid #ddd', cursor:'pointer'}}>Agregar al carrito</button>
      </form>
    </section>
  );
}
