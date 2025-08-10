// Placeholder de webhook de pagos (Wompi)
// Vercel detecta automáticamente las API Routes en App Router
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  console.log('Webhook recibido:', body);
  // TODO: validar firmas de Wompi y actualizar orden
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
}
