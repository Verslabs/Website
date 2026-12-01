# Network security setup

The browser cannot reliably determine whether a visitor is using a VPN. Verslabs includes an optional Cloudflare Worker endpoint in `security-worker.js` that checks the connecting IP server-side through IPQualityScore.

## Deploy
1. Deploy `security-worker.js` as a Cloudflare Worker.
2. Add a Worker secret named `IPQS_API_KEY` containing your IPQualityScore API key.
3. Add a route for the production hostname's `/api/security/check` path to this Worker.
4. Ensure the route preserves Cloudflare's `CF-Connecting-IP` header.
5. Test from a normal connection, a known VPN, and a proxy before enforcing the policy.

The front-end calls `GET /api/security/check`. A 403 response or JSON `blocked: true` prevents the site from opening. If the endpoint is unavailable or not deployed, the static website currently fails open so visitors are not accidentally locked out.

## Important limitations
VPN/proxy classification is probabilistic and depends on the reputation provider's data. False positives are possible, especially with mobile carrier networks, corporate gateways and public Wi-Fi. Review provider results and tune the policy before using it to deny customers. Do not store raw IP addresses or screening responses longer than necessary.

The API key must remain a Worker secret and must never be placed in `script.js` or any public asset.