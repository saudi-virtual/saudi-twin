export async function POST(request) {
  const body = await request.json();
  // Pretend we stored it (you can connect Postgres later)
  console.log("New Twin Application:", body);
  return new Response(JSON.stringify({ ok: true, twin_id: "temp-" + Date.now() }), { status: 200, headers: {"Content-Type":"application/json"} });
}
