import type { StarlightPlugin } from "@astrojs/starlight/types";

export interface AvurasoftThemeOptions {
	/**
	 * A short notice shown in small print under every page's footer, such as a trademark or non-affiliation
	 * statement. Plain text. Leave it out to show nothing.
	 */
	disclaimer?: string;
}

/**
 * The shared AvuraSoft look for Starlight sites: colors, typography, Gabarito and Geist fonts, code block styling, page
 * transitions, instant navigation, and the `av-*` content classes documented in the README.
 */
export default function avurasoftTheme(options?: AvurasoftThemeOptions): StarlightPlugin;
