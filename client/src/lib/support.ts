// Confirm the page and the payout recipient before enabling one of these providers.
// The destination is fixed in source so query strings and arbitrary URLs cannot override it.
const destinations = {
  github: "https://github.com/sponsors/apachaves",
  kofi: "https://ko-fi.com/apachaves",
  coffee: "https://buymeacoffee.com/apachaves",
};

export function supportUrl(key: unknown): string | undefined {
  if (key === "github" || key === "kofi" || key === "coffee") return destinations[key];
  return undefined;
}
