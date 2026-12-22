import { getPricing } from "./src/services/pricing-service.ts";

const MODULE_ID = "virtual:pricing";

/**
 * Serves `virtual:pricing`: the app's pricing, fetched once per build or dev session. A failing or
 * malformed API fails the build rather than ship wrong prices.
 */
export function pricingData(baseUrl) {
  let data;
  return {
    name: "landing-pricing-data",
    resolveId: (id) => (id === MODULE_ID ? `\0${MODULE_ID}` : undefined),
    async load(id) {
      if (id !== `\0${MODULE_ID}`) return;
      data ??= getPricing({ baseUrl }).catch((error) => {
        data = undefined;
        throw error;
      });
      return `export default ${JSON.stringify(await data)};`;
    },
  };
}
