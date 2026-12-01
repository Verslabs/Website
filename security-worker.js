/**
 * Verslabs network screening endpoint.
 * Deploy as a Cloudflare Worker and route /api/security/check to it.
 * Set IPQS_API_KEY as a Worker secret; never expose it in browser assets.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/security/check") return new Response("Not found", { status: 404 });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET" } });
    if (!env.IPQS_API_KEY) return Response.json({ error: "Security screening is not configured" }, { status: 503 });
    const ip = request.headers.get("CF-Connecting-IP");
    if (!ip) return Response.json({ error: "Client IP unavailable" }, { status: 503 });
    try {
      const endpoint = new URL("https://ipqualityscore.com/api/json/ip/" + encodeURIComponent(env.IPQS_API_KEY) + "/" + encodeURIComponent(ip));
      endpoint.searchParams.set("strictness", "1");
      endpoint.searchParams.set("allow_public_access_points", "true");
      endpoint.searchParams.set("lighter_penalties", "true");
      const upstream = await fetch(endpoint.toString(), { headers: { Accept: "application/json" } });
      if (!upstream.ok) return Response.json({ error: "Screening provider unavailable" }, { status: 503 });
      const data = await upstream.json();
      if (data.success !== true) return Response.json({ error: "Screening could not be completed" }, { status: 503 });
      const blocked = Boolean(data.vpn || data.proxy || data.tor || data.active_vpn || data.active_tor);
      return Response.json({ allowed: !blocked, blocked, reason: blocked ? "vpn_proxy_or_tor" : null }, {
        status: blocked ? 403 : 200,
        headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
      });
    } catch {
      return Response.json({ error: "Screening provider unavailable" }, { status: 503 });
    }
  }
};