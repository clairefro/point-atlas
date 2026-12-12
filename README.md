# Acupoint Atlas

Open `index.html` in a browser to use the standalone atlas. Its browser bundle
includes Three.js, so it works without an internet connection.

## npm

After the package is published, install it with `npm install tsubo-atlas` and
import it from a JavaScript or TypeScript application:

```js
import { mount } from 'tsubo-atlas';

const atlas = mount(document.getElementById('atlas'), {
  points: 'LI4 ST36'
});

// When the host removes the widget:
atlas.destroy();
```

The package includes its own styles inside the widget's shadow root; no CSS
import is needed. It depends on Three.js 0.128.0. The entry point is an ES
module intended for browser applications and bundlers.

## Browser script

For use without a bundler, copy `dist/tsubo-atlas.browser.js` from the package
and load it before mounting:

```html
<div id="atlas"></div>
<script src="tsubo-atlas.browser.js"></script>
<script>
  const atlas = TsuboAtlas.mount(document.getElementById('atlas'), {
    points: 'LI4 ST36'
  });
</script>
```

In either form, `points` is optional; omit it to use the standalone example,
or pass an empty string for an empty input. Each mount has its own state.
Call `destroy()` before removing a widget; it releases its rendering resources
and clears its contents. The same container can then be mounted again. The
widget uses a shadow root and cannot mount in a container with an existing
shadow root.

The widget fills its container's width and defaults to 680px tall. Override
`--tsubo-height` on the container for a different height. At container widths
of 720px or less, the layout stacks and grows vertically instead. A
`data-theme="dark"` attribute on the container or an ancestor enables dark
mode; the system color scheme is used otherwise. Set `data-theme="light"` on
the container to override dark mode.

The widget requires WebGL and a browser with Shadow DOM, ResizeObserver, and
CSS container query support. It is an embeddable browser widget, not yet a
Markdown processor or Obsidian plugin.

Locations are for study and reference, not medical guidance. Model positions
are approximate; some descriptions are marked as unverified by their source.
See `point-locations.js` for attribution and the source license.

## Development

Run `npm install`, `npm test`, and `npm run build`. Rebuild after changing the
widget or point data to update the checked-in browser bundle. `npm pack` also
builds the bundle and produces a package that can be installed locally for
testing. The project is MIT licensed; the separate PUNCTUM attribution and MIT
license still apply to its data.
