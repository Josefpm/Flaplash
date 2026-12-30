# FlapLash

🇪🇸 [Leer en español](README.md)

A visual bookmark organizer: your shortcuts arranged in boards and groups, with a search bar, light and dark themes, backups and optional sync through GitHub.

**Try it:** https://josefpm.github.io/Flaplash/

Everyone who uses it gets their own boards, stored in their own browser. Nobody else can see them, not even the author.

> The app's interface is in Spanish. All of it lives in a single `index.html` file, so translating it is a matter of editing that file's text.

## Quick guide

- **Add a link:** click an empty slot.
- **Open links:** they open in the same tab. Turn on the arrow button (top right) to open them in a new tab; a middle click always opens a new tab.
- **Rename a board:** double-click its tab.
- **Group tiles:** hold Ctrl (Cmd on Mac), click several tiles and release the key. They are gathered together inside a colored frame with a small tab showing the group's name; click that tab to change the name or color, or to undo the group. If you mark a tile together with one that is already in a group, it joins that group.
- **Take a tile out of a group:** drag it with Ctrl (Cmd on Mac) held down and drop it outside the frame.
- **On a phone:** long-press a tile to edit it, delete it, mark it for grouping or take it out of its group. Long-press and drag to move it.
- **Lock:** protect a board with a password. Its links are stored encrypted (AES-256), on GitHub and in backups as well. If you forget the password, they cannot be recovered.
- **Install it:** on a phone, browser menu → "Add to Home screen". It also works offline.

## Your own copy

You don't need to rely on this website. You have two options:

1. **Your own GitHub (recommended):** click **Fork** at the top right of this page. In your copy, go to **Settings → Pages**, choose the `main` branch and the `/ (root)` folder, and click **Save**. A minute later it will be live at `https://YOUR-USERNAME.github.io/Flaplash/`.
2. **Just the file:** download `index.html` and open it in your browser. Everything works, sync included; only installing it and using it offline require it to be served from a website (GitHub Pages or any other).

## Sync across devices (optional)

Your boards can be saved to a secret Gist in **your own** GitHub account (`flaplash-data.json`):

1. Create a token with only the `gist` permission: https://github.com/settings/tokens/new?scopes=gist&description=FlapLash
2. In the app, click the cloud icon, paste the token and click "Conectar con GitHub" (Connect with GitHub). Do this on every browser or phone.

The app reads the Gist when it opens, when you come back to it and every 5 minutes, and updates it whenever you change something. If two devices change things at the same time, it merges the changes; if they clash on the same board, it keeps both versions. The token is only stored in each device's browser.

Note: a secret Gist does not appear on your profile, but anyone with its link can see it. Locked boards are encrypted; everything else is only lightly obfuscated.

## Modifying it

The whole app is in `index.html` (HTML, styles and JavaScript). The [Tailwind CSS](https://tailwindcss.com/) styles are already compiled into the file. If you add new Tailwind classes, rebuild the styles with [Node.js](https://nodejs.org/):

```
node actualizar-estilos.mjs
```

If you change any of the app's files, also bump the `CACHE` name in `sw.js` so installed devices pick up the new version.

## License

[MIT with Commons Clause](LICENSE): you may use it (including at a company), copy it, modify it and share it for free, as long as you keep the attribution notice (FlapLash, by [Josefpm](https://github.com/Josefpm/Flaplash)). What is not allowed is **selling** it without the author's permission.
