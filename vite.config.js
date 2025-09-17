import { defineConfig } from "vite";
import leaf from '@leafphp/vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        tailwindcss(),
        react(),
        leaf({
            hotFile: "./hot",
            input: ["views/js/app.tsx", "views/css/app.css"],
            refresh: true,
        }),
    ],
});
