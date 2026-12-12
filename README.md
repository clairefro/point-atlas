# Acupoint Atlas

Open `index.html` in a browser to use the standalone atlas. The page loads
Three.js and OrbitControls from CDNs, so it requires an internet connection.

## Embed

Load the dependencies in order, then mount the widget in an empty HTML element:

```html
<div id="atlas"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
<script src="point-locations.js"></script>
<script src="tsubo-atlas.js"></script>
<script>
  const atlas = TsuboAtlas.mount(document.getElementById('atlas'), {
    points: 'LI4 ST36'
  });

  // When the host removes the widget:
  // atlas.destroy();
</script>
```

Set the local script URLs to wherever you host the two files. `points` is
optional; omit it to use the standalone example, or pass an empty string for
an empty input. Each mount has its own input, controls, and rendering state.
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
