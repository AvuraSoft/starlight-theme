# @avurasoft/starlight-theme

The shared look for AvuraSoft documentation sites built with [Starlight](https://starlight.astro.build). When this theme changes and a new version is released, every site that uses it picks up the change automatically.

It provides:

- The lavender accent and violet-tinted grays, in dark and light mode
- Gabarito for headings, Geist for text and Geist Mono for code, self-hosted and preloaded
- Styling for typography, tables, cards, link cards, asides, inline code, `<kbd>` and code blocks
- A translucent header and a soft pill for the current sidebar link
- A splash page hero with an accent gradient, lit from the top of the page and from behind the hero image
- Cross-document page transitions and instant navigation (hover prefetch and Chromium prerendering)
- An optional footer disclaimer
- A `FeatureCard` component, and the `av-*` content classes listed below

## Use it in a docs site

```sh
npm install @avurasoft/starlight-theme
```

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import avurasoftTheme from "@avurasoft/starlight-theme";

export default defineConfig({
	integrations: [
		starlight({
			title: "My project",
			plugins: [
				avurasoftTheme({
					// Optional: small print under every page's footer.
					disclaimer: "My project is an independent project. It is not affiliated with...",
				}),
			],
		}),
	],
});
```

Don't set `prefetch`, `experimental.clientPrerender` or `fonts` yourself, because the theme already configures them.

A site can still customize anything:

- **CSS:** files in the site's `customCss` load after the theme's, so they override it.
- **Components:** a component in the site's `components` replaces the theme's version (the theme overrides `Head` and `Footer`). To keep the fonts, a custom `Head` should render `<Font cssVariable="--font-gabarito" preload />`, `<Font cssVariable="--font-geist" preload />` and `<Font cssVariable="--font-geist-mono" preload />`. Without the Gabarito one, headings use Geist.
- **Code blocks:** `expressiveCode.styleOverrides` are applied on top of the theme's.

### Automatic updates

Add this `.github/renovate.json` to the project, and make sure the [Renovate GitHub app](https://github.com/apps/renovate) has access to the repository:

```json
{
	"$schema": "https://docs.renovatebot.com/renovate-schema.json",
	"extends": ["config:recommended"],
	"packageRules": [
		{
			"matchPackageNames": ["@avurasoft/starlight-theme"],
			"schedule": ["at any time"],
			"minimumReleaseAge": null
		},
		{
			"matchPackageNames": ["@avurasoft/starlight-theme"],
			"matchUpdateTypes": ["minor", "patch"],
			"automerge": true
		}
	]
}
```

When a new minor or patch version is released, Renovate opens a pull request, waits for the docs build to pass, then merges it. The docs workflow redeploys the site from there. A new major version opens a pull request for you to review and merge.

## Components

`FeatureCard` is Starlight's `Card` with a required `href`, which makes the whole card a link. Use it instead of `LinkCard` when you want an icon or Markdown in the body:

```mdx
import { CardGrid } from "@astrojs/starlight/components";
import FeatureCard from "@avurasoft/starlight-theme/components/FeatureCard.astro";

<CardGrid>
	<FeatureCard title="Fast" icon="rocket" href="/performance/">
		Built for **speed**.
	</FeatureCard>
</CardGrid>
```

`href` is used as is, so include the site's `base` if it has one. Avoid links inside the body, because the card's own link covers them.

## Content classes

Use these classes in MDX on any page. Add `not-content` where shown, so Starlight's prose styles don't apply.

| Class           | Use it on                                                     | What it looks like                                     |
| --------------- | ------------------------------------------------------------- | ------------------------------------------------------ |
| `accent`        | A `<span>` in the hero `title`                                | Text filled with the accent gradient                   |
| `av-window`     | A `<div>` in the hero `image.html`                            | A code editor window with a title bar                  |
| `av-steps`      | `<ol class="av-steps not-content">` of `<strong>` + `<span>`  | Numbered step cards, three across                      |
| `av-flow`       | `<ol class="av-flow">`                                        | A row of numbered pills joined by arrows               |
| `av-timeline`   | `<ol class="av-timeline not-content">` of `<a>` + `<span>`    | A vertical line of numbered, linked steps              |
| `sl-steps`      | Starlight's `<Steps>` component (restyled, nothing to add)    | Accent-coloured numbered steps, like `av-timeline`     |
| `av-disclosure` | A `<div>` holding a linked badge image and a `<p>`            | A centered badge and note, such as an AI usage notice  |

Inside an `av-window`, the structure is:

```html
<div class="av-window" role="img" aria-label="Example code">
	<div class="av-window-bar"><span>file-name.luau</span></div>
	<pre><span class="k">return</span> <span class="f">fn</span>(<span class="s">"text"</span>) <span class="c">-- note</span></pre>
	<div class="av-window-cmd">a shell command</div>
</div>
```

Highlight tokens with `k` (keyword), `f` (function), `s` (string), `c` (comment) and `p` (punctuation). The `av-window-cmd` line is optional.

The theme also defines `--av-font-heading`, `--av-radius`, `--av-border` and `--av-glow`, which a site's own CSS can use to match the theme.

## Develop

```sh
npm install
npm run dev
```

This serves the preview site in [`example/`](example/), which shows every part of the theme. Edit [`styles/theme.css`](styles/theme.css), the components or [`index.js`](index.js), and the preview reloads.

## Release

Use [Conventional Commits](https://www.conventionalcommits.org): `fix:` for a patch, `feat:` for a minor version, and `feat!:` or a `BREAKING CHANGE:` footer for a major version. Commits like `docs:` or `chore:` don't trigger a release.

After each push to `main`, the release workflow keeps a release pull request up to date with the next version and changelog. Merging that pull request publishes the version to npm, and Renovate then rolls it out to every docs site.

Minor and patch releases go live on every site without review, so anything that could break a site belongs in a major release. That includes renaming or removing a component, an `av-*` class or a CSS variable, removing an option, or raising the minimum Astro or Starlight version. Each site gets a major release as a pull request that waits for review.

## License

[MIT](LICENSE)
