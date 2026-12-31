import base from "./playwright.config";

export default { ...base, testMatch: "units.play.ts", globalSetup: "./e2e/units-setup.ts", workers: 3 };
