import { DISPLAY_CURRENCIES, type DisplayCurrency, type FxRates } from "@/lib/currency";

/**
 * GET /api/fx — reference exchange rates from US dollars, for showing
 * approximate prices in the visitor's currency.
 *
 * Source: ExchangeRate-API's open endpoint (no key, updated once a day,
 * attribution required — the UI links to it next to converted prices).
 * Set `FX_RATES_URL` to use another provider with the same response shape,
 * or `FX_RATES_URL=off` to show USD only.
 *
 * Rates are never invented: if the provider fails, this returns 503 and the
 * site falls back to USD prices.
 */

const DEFAULT_URL = "https://open.er-api.com/v6/latest/USD";

interface ProviderResponse {
  result?: string;
  base_code?: string;
  time_last_update_unix?: number;
  rates?: Record<string, number>;
}

export async function GET() {
  const url = process.env.FX_RATES_URL ?? DEFAULT_URL;
  if (url === "off") return unavailable();

  try {
    const response = await fetch(url, { next: { revalidate: 6 * 3600 } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = (await response.json()) as ProviderResponse;
    if (data.result !== "success" || data.base_code !== "USD" || !data.rates || !data.time_last_update_unix) {
      throw new Error("Unexpected response");
    }

    const rates: Partial<Record<DisplayCurrency, number>> = {};
    for (const code of DISPLAY_CURRENCIES) {
      const rate = data.rates[code];
      if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) rates[code] = rate;
    }

    const body: FxRates = {
      base: "USD",
      rates,
      updatedAt: new Date(data.time_last_update_unix * 1000).toISOString(),
      source: "ExchangeRate-API",
      sourceUrl: "https://www.exchangerate-api.com",
    };
    return Response.json(body, {
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400" },
    });
  } catch (error) {
    console.error("[fx]", error);
    return unavailable();
  }
}

function unavailable() {
  return Response.json({ status: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}
