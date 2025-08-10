export default function Checkout() {
  return (
    <section>
      <h1 style={{fontSize:24}}>Checkout (demo)</h1>
      <p>Aquí integraremos el <strong>Wompi Checkout</strong> con redirección segura.</p>
      <ol>
        <li>Crear orden en tu base de datos (Supabase) y calcular el total.</li>
        <li>Redirigir a Wompi (Checkout o Link de pago).</li>
        <li>Wompi regresa y tu webhook confirma el pago.</li>
      </ol>
      <p>Mientras tanto, este es un placeholder.</p>
    </section>
  );
}
