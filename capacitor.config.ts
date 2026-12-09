import type { CapacitorConfig } from "@capacitor/cli";
const config:CapacitorConfig={
  appId:"zw.co.tinayewayne.app",
  appName:"Tinaye Wayne",
  webDir:"dist",
  bundledWebRuntime:false,
  server:{androidScheme:"https"},
  ios:{contentInset:"automatic",preferredContentMode:"mobile"}
};
export default config;