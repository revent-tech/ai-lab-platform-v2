/**
 * Preloaded by `bun test` (see bunfig.toml). That starts Bun's own runner, which skips
 * vitest.config.ts and fails in confusing ways, so stop it and name the right command.
 */
console.error("\nThis repo tests with Vitest, not Bun's test runner. Run:\n\n  bun run test\n");
process.exit(1);
