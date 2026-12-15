/// <reference types="vite/client" />
const assets = import.meta.glob("../images/logo.{png,jpg,jpeg,svg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
export const logoUrl: string | undefined = Object.values(assets)[0] as string | undefined;
