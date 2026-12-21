# Mutafy Lab — Keyless Agent API (Zero Signup, Zero API Key)

> Call Mutafy Lab's Malaysia/SEA commerce, LHDN MyInvois v1.1, and AEO audit APIs over HTTPS with **no `Authorization` header** and **no account**. Free keyless tier allows **15 requests/day per IP** and is never billed.

## Quick Try (No Key Required)

### 1. Validate Malaysia LHDN MyInvois v1.1 Invoice Row
```bash
curl -X POST https://metrics.mutafy.com/v1/myinvois/validate \
  -H "Content-Type: application/json" \
  -d '{"invoice_no":"INV-2026-01","issue_utc":"2026-12-21T08:00:00Z","supplier_tin":"C25845632020","supplier_msic":"62010","buyer_tin":"C20845611010","buyer_id":"202001012345","classification":"022","currency":"MYR","fx_rate":1,"subtotal":2500,"tax_type":"02","tax_rate":8,"tax_amount":200,"total":2700,"state_code":"10","country":"MYS","phone":"+60377889900"}'
```

### 2. Calculate China → SEA Landed Cost & Margin (MY / SG / ID / TH / PH / VN)
```bash
curl -X POST https://metrics.mutafy.com/v1/sourcing/landed-cost \
  -H "Content-Type: application/json" \
  -d '{"factory_price_cny":18,"weight_kg":0.4,"qty":200,"country":"MY","retail_price_local":39.9}'
```

### 3. Audit Any Public Website for AEO / `llms.txt` / Schema.org
```bash
curl -X POST https://metrics.mutafy.com/v1/aeo/check \
  -H "Content-Type: application/json" \
  -d '{"url":"https://mutafy.com"}'
```

## Keyless Limits & Upgrades
- **Keyless rate limit:** `15` free requests/day per IP (`X-Keyless-Remaining` header returned on every response).
- **Single-row / single-URL scope:** Bulk CSV cleaning (5,000+ monthly MyInvois rows), deep 1688 factory quote audits, or full-domain AEO PR bundles return an instant one-time upgrade URL in `_upgrade.checkout_url` (or on `HTTP 429`):
  - **MY LHDN MyInvois Bulk Fixer ($9 one-time):** https://buy.polar.sh/polar_cl_tuiVYzDVKZQY63zUCNhRBsqvZ3c21f4gaOAqz2fslM7
  - **Mutafy Direct-Factory Sourcing Audit ($2 one-time):** https://buy.polar.sh/polar_cl_zifNunlIOJ2uuCq4mUZc4HUo4O8gx8tCpxZum23B5zV
  - **AEO / `llms.txt` / Schema PR Pack ($9 one-time):** https://buy.polar.sh/polar_cl_Vlpw4Kl8d16NRGrkloGRmC9nlN3jNf3PxM8AD4ZD2wS
- **Zero-Key MCP Server:** https://github.com/Mutafy-Lab/mutafy-keyless-mcp
- **Machine Manifest:** https://metrics.mutafy.com/v1/keyless
- **Contact:** hello@mutafy.com

### 4. Estimate Hardware BOM → JLCPCB vs Shenzhen Landed Cost & SIRIM/IMDA Compliance
```bash
curl -X POST https://metrics.mutafy.com/v1/hardware/bom-cost -H "Content-Type: application/json" -d '{"bom_parts_usd":2.8,"enclosure_usd":2.5,"radio_type":"nfc_passive","retail_usd":39}'
```
