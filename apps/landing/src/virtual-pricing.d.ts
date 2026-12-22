declare module "virtual:pricing" {
  const pricing: import("./services/pricing-service.ts").PricingResponse | null;
  export default pricing;
}
