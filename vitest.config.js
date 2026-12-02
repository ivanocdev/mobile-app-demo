import { defineConfig } from "vitest/config";

// Unit tests cover the pure parts of the app (business rules and the demo
// data layer), so they run in plain Node without React Native.
export default defineConfig({
  test: {
    environment: "node",
    include: ["__tests__/**/*.test.js"],
  },
});
