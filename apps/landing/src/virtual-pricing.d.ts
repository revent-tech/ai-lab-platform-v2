declare module "virtual:pricing" {
  const pricing: import("./services/pricing-service.ts").PricingResponse;
  export default pricing;
}
