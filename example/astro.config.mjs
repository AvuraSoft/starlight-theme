// @ts-check
// A small site for previewing the theme. `npm run dev` from the repository root serves it, and CI builds it.
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import avurasoftTheme from "../index.js";

export default defineConfig({
	site: "https://docs.avurasoft.com",
	integrations: [
		starlight({
			title: "Theme preview",
			plugins: [avurasoftTheme({ disclaimer: "This is the footer disclaimer, set with the theme's disclaimer option." })],
			sidebar: [{ label: "Pages", items: [{ autogenerate: { directory: "pages" } }] }],
		}),
	],
});
