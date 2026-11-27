# Astro Starter Kit: Minimal

```sh
bun create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Looks

The site has two orthogonal appearance axes, both persisted in `localStorage`
and applied by an inline pre-paint script in `src/layouts/BaseLayout.astro`:

| Axis     | Attribute      | Values                                          |
| :------- | :------------- | :---------------------------------------------- |
| Palette  | `data-theme`   | `original`, `tokyo-midnight`, `dracula`, `blood-moon` |
| Look     | `data-ui`      | `default`, `tui` (the "minimal" terminal look)  |

`src/lib/appearance.ts` is the single source of truth for both lists. No page
ships different markup per look — `src/styles/tui.css` is unlayered CSS that
restyles the existing DOM, and `src/components/TuiChrome.astro` adds the status
bar, overlays and the keyboard cursor.

Switch looks with <kbd>Ctrl</kbd>+<kbd>`</kbd> or the `minimal` chip in the
header. The terminal look is keyboard-only (the pointer is hidden and disabled
on fine-pointer devices), so it ships its own bindings:

```
j / k        next / previous item        gg / G   first / last item
Enter / o    open the focused item       1-5      jump to a nav section
/            filter every link on page   p        cycle the palette
Ctrl+d / u   half page down / up         H / L    history back / forward
?            key list                    q / esc  back, or clear the cursor
Ctrl+`       leave the minimal look
```
