// @ts-check
import { fontProviders } from "astro/config";

/** @typedef {import("./index.d.ts").AvurasoftThemeOptions} AvurasoftThemeOptions */
/** @typedef {import("@astrojs/starlight/types").StarlightPlugin} StarlightPlugin */
/** @typedef {[string, ...string[]]} NonEmptyStrings */

const NAME = "@avurasoft/starlight-theme";
const VIRTUAL_CONFIG = "virtual:avurasoft-starlight-theme/config";

// Unicode ranges match Fontsource's own @font-face rules for these subsets.
/** @type {NonEmptyStrings} */
const LATIN = ["U+0000-00FF", "U+0131", "U+0152-0153", "U+02BB-02BC", "U+02C6", "U+02DA", "U+02DC", "U+0304", "U+0308", "U+0329", "U+2000-206F", "U+20AC", "U+2122", "U+2191", "U+2193", "U+2212", "U+2215", "U+FEFF", "U+FFFD"];
/** @type {NonEmptyStrings} */
const LATIN_EXT = ["U+0100-02BA", "U+02BD-02C5", "U+02C7-02CC", "U+02CE-02D7", "U+02DD-02FF", "U+0304", "U+0308", "U+0329", "U+1D00-1DBF", "U+1E00-1E9F", "U+1EF2-1EFF", "U+2020", "U+20A0-20AB", "U+20AD-20C0", "U+2113", "U+2C60-2C7F", "U+A720-A7FF"];

/**
 * Fonts API family for a Fontsource variable font, using its Latin and Latin Extended files.
 *
 * The files are resolved from this package, not from the site, so the site doesn't need Fontsource installed.
 *
 * @param {string} name
 * @param {string} pkg
 * @param {string} cssVariable
 * @param {string} fallback
 * @param {string} [weight] The font's variable weight range.
 */
function fontsource(name, pkg, cssVariable, fallback, weight = "100 900") {
	/** @param {string} subset */
	const file = (subset) => new URL(import.meta.resolve(`@fontsource-variable/${pkg}/files/${pkg}-${subset}-wght-normal.woff2`));
	return {
		provider: fontProviders.local(),
		name,
		cssVariable,
		fallbacks: [fallback],
		options: {
			variants: [
				{ src: [file("latin")], weight, style: /** @type {const} */ ("normal"), unicodeRange: LATIN },
				{ src: [file("latin-ext")], weight, style: /** @type {const} */ ("normal"), unicodeRange: LATIN_EXT },
			],
		},
	};
}

/**
 * The shared AvuraSoft look for Starlight sites: colors, typography, Gabarito and Geist fonts, code block styling, page
 * transitions, instant navigation, and the `av-*` content classes documented in the README.
 *
 * @param {AvurasoftThemeOptions} [options]
 * @returns {StarlightPlugin}
 */
export default function avurasoftTheme(options = {}) {
	const themeConfig = { disclaimer: options.disclaimer ?? null };

	return {
		name: NAME,
		hooks: {
			"config:setup"({ config, updateConfig, addIntegration }) {
				// The site's own settings win everywhere: its CSS loads after the theme's, its component overrides
				// replace the theme's, and its code style overrides are applied on top.
				const userExpressiveCode = config.expressiveCode;
				const userEc = typeof userExpressiveCode === "object" ? userExpressiveCode : {};
				const userStyles = userEc.styleOverrides ?? {};

				updateConfig({
					customCss: [`${NAME}/styles/theme.css`, ...(config.customCss ?? [])],
					components: {
						Head: `${NAME}/components/Head.astro`,
						Footer: `${NAME}/components/Footer.astro`,
						...config.components,
					},
					expressiveCode:
						userExpressiveCode === false
							? false
							: {
									...userEc,
									styleOverrides: {
										borderRadius: "0.625rem",
										borderColor: "var(--sl-color-gray-5)",
										codePaddingBlock: "0.875rem",
										...userStyles,
										frames: {
											frameBoxShadowCssValue: "none",
											...userStyles.frames,
										},
									},
								},
				});

				addIntegration({
					name: `${NAME}/astro`,
					hooks: {
						"astro:config:setup"({ updateConfig: updateAstroConfig }) {
							updateAstroConfig({
								// Fetch pages before they are clicked so navigation feels instant. "hover" also fires on
								// keyboard focus and touchstart, so it covers mobile without prefetching every sidebar link.
								prefetch: { prefetchAll: true, defaultStrategy: "hover" },
								experimental: {
									// Fully prerender prefetched pages in Chromium browsers through the Speculation Rules
									// API. Other browsers fall back to a normal prefetch.
									clientPrerender: true,
								},
								// Self-hosted and preloaded (see components/Head.astro), so they are usually ready before
								// first paint. The fallback fonts are metric-adjusted to match, so text barely shifts.
								fonts: [
									fontsource("Gabarito", "gabarito", "--font-gabarito", "sans-serif", "400 900"),
									fontsource("Geist", "geist", "--font-geist", "sans-serif"),
									fontsource("Geist Mono", "geist-mono", "--font-geist-mono", "monospace"),
								],
								vite: {
									plugins: [
										{
											name: `${NAME}/config`,
											resolveId(id) {
												if (id === VIRTUAL_CONFIG) return `\0${VIRTUAL_CONFIG}`;
											},
											load(id) {
												if (id === `\0${VIRTUAL_CONFIG}`) return `export default ${JSON.stringify(themeConfig)};`;
											},
										},
									],
								},
							});
						},
					},
				});
			},
		},
	};
}
