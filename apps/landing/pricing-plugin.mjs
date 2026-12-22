import { getPricing } from "./src/services/pricing-service.ts";

const MODULE_ID = "virtual:pricing";

/**
 * Serves `virtual:pricing`: the app's pricing, fetched once per build or dev session. A failing or
 * malformed API only warns and serves `null`, so the pages show no prices.
 */
export function pricingData(baseUrl) {
  let data;
  return {
    name: "landing-pricing-data",
    resolveId: (id) => (id === MODULE_ID ? `\0${MODULE_ID}` : undefined),
    async load(id) {
      if (id !== `\0${MODULE_ID}`) return;
      data ??= getPricing({ baseUrl }).catch((error) => {
        console.warn(`Pricing API unavailable, building without prices. ${error.message}`);
        return null;
      });
      return `export default ${JSON.stringify(await data)};`;
    },
  };
}
