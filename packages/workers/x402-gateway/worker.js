/**
 * Mutafy x402 (HTTP 402 Payment Required) Autonomous Edge Gateway (Cloudflare Worker ready).
 * Accepts USDC on Base Mainnet (eip155:8453) with zero human KYC or login walls.
 */
export const PAY_TO = "0x5e82a77d9BA8fB504E97033502bb1fc24fc11F2E";
export const BASE_USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";

function x402Challenge(resource, atomicAmount, description) {
  return new Response(
    JSON.stringify({
      x402Version: 1,
      error: "Payment Required",
      accepts: [
        {
          scheme: "exact",
          network: "base",
          maxAmountRequired: String(atomicAmount),
          resource,
          description,
          mimeType: "application/json",
          payTo: PAY_TO,
          maxTimeoutSeconds: 300,
          asset: BASE_USDC,
          extra: { name: "USD Coin", version: "2" },
        },
      ],
    }),
    {
      status: 402,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-Payment-Protocol": "x402/1.0",
      },
    }
  );
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ status: "ok", publisher: "Mutafy", payTo: PAY_TO, protocol: "x402/1.0" });
    }
    const paymentHeader = request.headers.get("X-PAYMENT") || request.headers.get("PAYMENT-SIGNATURE");
    if (url.pathname === "/v1/x402/audit-sku-batch") {
      if (!paymentHeader) {
        return x402Challenge(url.toString(), 50000, "Mutafy 500-SKU 2026 Marketplace Net-Profit Audit ($0.05 USDC)");
      }
      return Response.json({ status: "payment_header_received", next: "facilitator_verify_and_execute", payTo: PAY_TO });
    }
    if (url.pathname === "/v1/x402/commerce-intel") {
      if (!paymentHeader) {
        return x402Challenge(url.toString(), 2500, "Mutafy 1688/XHS/Shopee Structured Commerce Record ($0.0025 USDC)");
      }
      return Response.json({ status: "payment_header_received", next: "facilitator_verify_and_execute", payTo: PAY_TO });
    }
    return new Response("Not Found", { status: 404 });
  },
};
