import Link from 'next/link';

export default function Home() {
  return (
    <section>
      <h1 style={{fontSize:28, marginBottom:8}}>¡Bienvenido a Yumix!</h1>
      <p style={{color:'#444'}}>Tu tienda minimal lista para crecer. Despliega en Vercel y empieza a vender.</p>
      <div style={{marginTop:16}}>
        <Link href="/catalogo">Ver catálogo →</Link>
      </div>
    </section>
  );
}
