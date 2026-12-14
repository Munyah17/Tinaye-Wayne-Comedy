import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
export default defineConfig({
  plugins:[react()],
  envPrefix:["VITE_","NEXT_PUBLIC_"],
  resolve:{alias:{"react-native": "react-native-web"}},
  define:{"process.env.NODE_ENV":JSON.stringify(process.env.NODE_ENV)},
  build:{outDir:"dist",sourcemap:false},
  server:{host:"0.0.0.0"},
  preview:{host:"0.0.0.0"}
});