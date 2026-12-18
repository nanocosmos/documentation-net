---
id: nanoplayer_feature_customization
title: UI and customization 
sidebar_label: UI and customization
---

Changing parameters is straightforward and easy. You can have a tailor-made design and a smooth appearance within seconds. **It is possible**, among others, **to adjust integrated player controls, icons, background color, add a poster, change the cursor** etc. Of course, you can also disable all built-in styles. In this manual, we will go through customizable elements so that  **H5Live Player** UI will suit all your needs.

![Screenshot: H5Live Player View with Poster](../assets/nanoplayer/h5Live_view_with_poster.png)
*Screenshot: H5Live Player View with Poster*

1. [**View**](#other-customizations): Video overlayer including visible styles, controls and poster/background.
2. [**Center View**](#other-customizations): Can include play button [see example above], loading animation, mute/volume icon.
3. [**Controls**](#built-in-controls-animations-and-styles): Control bar with play/pause control, mute control, volume control (slider), playback time, fullscreen control.
4. [**Poster**](#poster) / [**background**](#background-color-of-the-player): A poster [image of your choice] that can be set and the background color can be changed.

Below you have a short description of each property and how-to for adjusting styles. To change the style of a running player without a new setup, see [`updateStyle`](#update-style).

## Built-in controls, animations and styles {#built-in-controls-animations-and-styles}

The [**nanoStream H5Live Player Version 4.9.1**](https://www.nanocosmos.de/blog/2021/02/nanostream-player-4-9-1-introducing-a-new-design/) is introducing new possibilities in terms of design. The control bar and control icons background colors are customizable. The player is more vivid due to additional button behavior: `buttonHighlighting`, `buttonAnimation` and a variety of available cursors with `buttonCursor`. <br/> 
See the [config](./nanoplayer_api#nanoplayerconfig--codeobjectcode) here.

![Screenshot: Default style of the H5Live Player](../assets/nanoplayer/h5Live_view_nanoplayer_default.png)
*Screenshot: Default style of the H5Live Player*

### `symbolColor` and `controlBarColor`

In `config.style.symbolColor` you need to pass the value of the desired color. The default value is `"rgba(244,233,233,1)"`.
The control bar color background is set by default to `"rgba(0,0,0,0.5)"`. To change it, insert the string with desired color value in `config.style.controlBarColor`.

To change one of the colors, insert its value in one of the formats (all case insensitive):

- RGB e.g. `"rgb(255,165,0)"` and with alpha `"rgba(255,165,0,0.5)"`
- HEX e.g. `"#FFA500"` or `"#fa0"` and with alpha `"#FFA500AA"` or `"#fa0a"`
- HSL e.g. `"hsl(39,100%,50%)"` and with alpha `"hsla(39,100%,50%,0.5)"`
- valid CSS Keyword (e.g. `"pink"`/`"white"`/`"aquamarine"`)

#### Example with HEX color value for symbolColor and controlBarColor:

```javascript
"style": {
    "symbolColor"     : "#ed7d0e",
    "controlBarColor" : "#000000FF"
}
```
![Screenshot: Example with HEX color value for symbolColor and controlBarColor](../assets/nanoplayer/h5Live_view_symbolColororange.png)
*Screenshot: Example with HEX color value for symbolColor and controlBarColor*

#### Example with RGBA color value and transparency:

```javascript
"style": {
    "symbolColor"     : "rgb(255,255,255)",
    "controlBarColor" : "rgba(237,125,14,0.8)"
}
```

![Screenshot:  Example with RGBA color value and transparency](../assets/nanoplayer/h5Live_view_colorBar.png)
*Screenshot: Example with RGBA color value and transparency*

### `buttonHighlighting` and `buttonAnimation`

Both properties add the 3D effect to the player and make it more lively.

- `buttonHighlighting` on hover activates a shadow container of the button
- `buttonAnimation` on hover magnifies the button and bounces when clicked

The  `config.style.buttonHighlighting` and `config.style.buttonAnimation` properties will either be:

- `true` by default, means that they are displayed
- `false` to have them disabled

#### Example

```javascript
"style": {
    "buttonHighlighting" : false,
    "buttonAnimation"    : false
}
```

### `buttonCursor`

To change the cursor, you can use any CSS cursor property, e.g:

- `buttonCursor="default"`
- `buttonCursor="pointer"`
- `buttonCursor="grab"`

The default value is set to `"pointer"`. To change it, implement the string with the desirable CSS cursor in `config.style.buttonCursor`

#### Example

```javascript
"style": {
    "buttonCursor": "default"
}
```

Changing the default value to `"default"`, resolves in a switch from the pointing finger to an arrow while hovering over a clickable element.

### Poster {#poster}

Poster images, which are displayed while the video element is loading, are supported and can be added in the `config.style.poster`. The string has to be a relative or absolute path to a valid image source like `"./assets/poster.png"` or image URL.

#### Example

```javascript
"style": {
    "poster": "https://[yourdomain]/assets/niceimage.png"
}
```

### Background color of the player {#background-color-of-the-player}

To change the background color of the player set the backgroundColor parameter in `config.style.backgroundColor` to the desired color. By default, it is set to `"black"`.

```javascript
"style": {
    "backgroundColor": "white"
}
```

## Responsiveness

To make the player responsive and preserve the aspect ratio, you need to set up player configuration and the CSS of playerDiv.

### Player configuration

Set the `style.width` and `style.height` properties inside the player config to `auto` to  keep the size of the parent container.

```javascript
// player config 
    var config = {
        "style": {
            "width"  : "auto",
            "height" : "auto"
        },
        ...
    }
```

### playerDiv CSS

Set a percentage value for `padding-bottom` to maintain the aspect ratio of the players `<div>` element.
For a 16:9 aspect ratio: **(9 / 16 = 0.5625) = 56.25%**

```html
    <body>
        <div id="playerDiv" style="width:100%;padding-bottom:56.25%"></div>
    </body>
```

### Other aspect ratios

| Aspect ratio | padding-bottom |
| ------------ | -------------- |
| 1:1          | 100%           |
| 16:9         | 56.25%         |
| 4:3          | 75%            |

### Scaling Options

In video playback, scaling refers to the process of adjusting the size and aspect ratio of a video to fit within the dimensions of the player or display screen. Scaling is essential for ensuring that videos are displayed properly and optimally on various devices and screen sizes. Different scaling options are available to accommodate different aspect ratios and preferences, each offering unique benefits and considerations.
In H5Live player scaling can be adjusted in the `config.style`:

```javascript
    "style": {
        "scaling": "crop"
    }
```
#### Modes:

#### Original graphic without scaling for comparison with each scaling option
![Original graphic](../assets/nanoplayer/h5live_original.png)<br/>
*Original graphic*

1. Letterbox

Letterboxing maintains the aspect ratio of the video by adding black bars to the sides or top and bottom of the video to fit it within the player's dimensions without stretching or cropping. This method is keeping the original aspect ratio.
By default, the scaling option is set to `"letterbox"`.

Use Case: Ideal for maintaining the original aspect ratio of the video while ensuring it fits within the player's frame without distortion. 

    "scaling" : "letterbox"

![Screenshot: H5Live Player scaling letterbox](../assets/nanoplayer/h5live_scaling_letterbox43.png)<br/>
*Screenshot: H5Live Player scaling set to letterbox, 16:9 stream would look like this in a 4:3 player*

2. Crop

Cropping removes parts of the video frame to fit it within the player's dimensions, resulting in a loss of content from the original video. This method is keeping the original aspect ratio but could be removing parts of content.

Use Case: Useful when you want to fill the entire player frame with the video content, even if it means cropping parts of the original video.

    "scaling" : "crop"

![Screenshot: H5Live Player scaling crop](../assets/nanoplayer/h5live_scaling_crop43.png)<br/>
*Screenshot: H5Live Player scaling set to crop, 16:9 stream would look like this in a 4:3 player*

3. Fill

Filling scales the video to completely fill the player's frame, potentially distorting the video if the aspect ratio of the video and player frame differs. This method is not prioritizing the original aspect ratio.

Use Case: Suitable for cases where filling the player frame with the video content is more important than maintaining the original aspect ratio, such as fullscreen playback. 

    "scaling” : "fill"

![Screenshot: H5Live Player scaling fill](../assets/nanoplayer/h5live_scaling_fill43.png)<br/>
*Screenshot: H5Live Player scaling set to fill, 16:9 stream would look like this in a 4:3 player*


## Other Customizations {#other-customizations}

The NanoPlayer exposes several configuration options to control how the player is rendered, from
completely hiding the player UI to accessing the underlying media element directly.

## Disable View Completely
 
Setting `style.view` to `false` removes all player chrome: controls, icons, overlays, and container
styling. You receive a plain media element: either a `<video>` or `<canvas>` depending on the
active playback mode with no visual wrapping from the player. 
Since H5Live Player version 5.0.7 default `CanvasElement` behavior for MOQ playback with `style.view: false` is adjusted to match `HTMLVideoElement` behavior in MSE/HLS playback, ensuring similar display across all playback modes.
 
```js
"style": {
    "view": false
}
```
 
**When to use this:**
- Embedding the stream as a background element
- Integrating the player into a design system where no default styling should be used
 

### Disable built-in controls

Inline controls are set by default. However, it is possible to disable them by changing the value to `false` in `config.style.controls`.

```javascript
"style": {
    "controls": false
}
```

:::info
If you create custom controls or other overlay elements make sure to set the z-index value > 10 to ensure they are positioned on top of the video layer.
:::

### Video Element vs. Canvas
 
Depending on the active playback mode, the player renders using different underlying elements:
 
| Playback mode | Element | Notes |
|---|---|---|
| MSE / HLS (h5live) | `<video>` | Standard HTML5 video element |
| MoQ / WebCodecs | `<canvas>` | Frames are decoded and painted by the player |
 
 
### Applying your own styles
 
If you need to override default appearance, for example, to fill a container, apply a border,
or set a background colour, target the player's wrapper rather than the media element directly:
 
```css
/* Target the player wrapper */
#playerDiv {
    border-radius: 8px;
    overflow: hidden;
    background: #000;
}
```
 
Avoid setting `width`, `height`, or `object-fit` directly on the inner media element, as the player manages these internally.
---

### Style as an audio-only player

To style the player as audio-only (without displaying the video element), it is enough to set the audioPlayer value to `true` in `config.style.audioPlayer`.

```javascript
"style": {
    "audioPlayer": true
}
```

![Screenshot: Style as an audio-only player](../assets/nanoplayer/h5Live_view_audioOnly.png) <br/>
*Screenshot: Style as an audio-only player*

To customize audio-only control bar follow [built-in controls customization](#built-in-controls-animations-and-styles).

### Display audio-only stream

For audio-only stream, when there is no video, you can style the player to have a black background in the video frame and audio controls.

```javascript
"style": {
    "displayAudioOnly": true
}
```

### Hide fullscreen control

To hide fulscreen control icon set the fullscreen control to `false` in `config.style.fullScreenControl`.

```javascript
"style": {
    "fullScreenControl": false
}
```

### Other customizable parameters with a boolean value

It is possible to customize other parameters as well by setting them to `true` or `false` in `config.style.[parameter]`, e.g.:

- `interactive`
- `view`
- `keepFrame`
- `centerView`

A list of all parameters available for styling can be found in [NanoPlayer API](./nanoplayer_api/#NanoPlayer..config) in the `config.style` object.

## Change the style at runtime with `updateStyle` {#update-style}

With `player.updateStyle(style)` you can change the look and layout of a running player on the fly, without a new `setup()` and without interrupting playback. Colors, scaling, poster, size and controls can be adjusted at any time, for example on device rotation, on theme switches or when the page layout changes.

```javascript
player.updateStyle(style).then(function (style) { /* ... */ }, function (error) { /* ... */ });
```

`style` is an object with the same properties as `config.style` in `setup()`. Only the given properties are changed, all others keep their current value. Changes are applied immediately and playback continues.

### When it can be called

- From the `onReady` event on, for as long as the player exists.
- In every player state: ready, loading, playing, paused and in fullscreen.

### Supported properties

| Property | Type | Description |
| --- | --- | --- |
| `backgroundColor` | string | Background color of the player, any CSS color |
| `fullScreenBackgroundColor` | string | Background color in fullscreen, `"inherit"` uses `backgroundColor` |
| `symbolColor` | string | Color of the symbols in the center view and controls |
| `controlBarColor` | string | Color of the control bar |
| `scaling` | string | `"letterbox"`, `"fill"`, `"crop"`, `"original"` or `"resize"` |
| `poster` | string | Image path or URL of the poster, `""` removes it |
| `keepFrame` | boolean | Show the last frame after a pause |
| `buttonAnimation` | boolean | Short button animations on mouseover and click |
| `buttonHighlighting` | boolean | Highlight buttons on hover |
| `buttonCursor` | string | CSS cursor of the buttons, e.g. `"pointer"` |
| `displayAudioOnly` | boolean | Show the audio symbol for audio-only streams |
| `displayMutedAutoplay` | boolean | Show the muted symbol after muted autoplay |
| `width` | string | Width in px or %, or `"auto"` |
| `height` | string | Height in px or %, or `"auto"` |
| `aspectratio` | string | Aspect ratio in the format `"16/9"` |
| `controls` | boolean | Show or hide the controls |
| `interactive` | boolean | Enable or disable interaction on click and touch |
| `centerView` | boolean | Enable or disable the animations and icons in the center of the player |
| `fullScreenControl` | boolean | Show or hide the fullscreen button |

`view` and `audioPlayer` can only be set once in `setup()`.

To reset a property to its default value, set it to `""` or `undefined`:

```javascript
player.updateStyle({ symbolColor: "", scaling: "" });
```

### Return value and errors

`updateStyle` returns a Promise:

- **Resolves** with the complete current style, an object with the same properties as `config.style`.
- **Rejects** with an error object `{ code, reason, message }`:

| Code | Reason | When |
| --- | --- | --- |
| 5301 | `invalid` | Unknown property, a property that can only be set in `setup()`, or an invalid value |
| 5302 | `disabled` | `style.view` is disabled in the setup config |
| 5303 | `setup` | Setup is still in progress or has failed; `updateStyle` is available from `onReady` on |

The update is validated as a whole: if one property is invalid, no property is changed.

### Poster handling

- `poster` takes any valid image source, e.g. `"./assets/poster.png"` or `"https://[yourdomain]/assets/poster.gif"`.
- `""` removes the poster. `false`, `null` and `0` are accepted as well.
- The poster image is loaded only while it is visible, which saves bandwidth.
- A poster download that has not finished is cancelled when playback starts or when the poster is removed.
- With `keepFrame: false` the poster is shown again when the player pauses.

### `onStyleChange` event

The `onStyleChange` event fires after `updateStyle` has changed at least one value. It does not fire if the update did not change anything.

| Property | Description |
| --- | --- |
| `data.style` | The complete style after the update |
| `data.changed` | Array with the names of the changed properties |

```javascript
config.events.onStyleChange = function (event) {
    console.log("style changed: " + event.data.changed.join(", "));
};
```

### Examples

Change several properties at once:

```javascript
player.updateStyle({
    backgroundColor : "#101010",
    symbolColor     : "orange",
    scaling         : "crop"
}).then(function (style) {
    console.log("scaling is now " + style.scaling);
}, function (error) {
    console.log("updateStyle rejected: " + error.code + " " + error.reason + ", " + error.message);
});
```

Set, change or remove the poster:

```javascript
player.updateStyle({ poster: "./assets/poster.png" });
player.updateStyle({ poster: "./assets/poster-2.png" });
player.updateStyle({ poster: "" });
```

Switch the scaling on device rotation (listen to `matchMedia`, because `orientationchange` fires before the new size is known):

```javascript
var portrait = window.matchMedia("(orientation: portrait)");
var applyScaling = function () {
    player.updateStyle({ scaling: portrait.matches ? "crop" : "letterbox" });
};
portrait.addEventListener("change", applyScaling);
applyScaling();
```

Remove the poster when playback starts:

```javascript
config.events.onPlay = function () {
    player.updateStyle({ poster: "" });
};
```

Resize the player:

```javascript
player.updateStyle({ width: "100%", aspectratio: "9/16" });
```

## Example code snippet with customization

In this example we want to change `controlBarColor` and `symbolColor`, replace the default `buttonCursor` and disable the `buttonAnimation`. In addition the `playerDiv` is styled responsive. For presentation, we insert all other customizable parameters within the `style` object. To try it out simply copy the snippet and paste it into a body of any HTML file (replace the streamname `[your_streamname]` with yours).

```html showLineNumbers
    <div id="playerDiv" style="width:100%;padding-bottom: 56.25%"></div>
    <script src="//demo.nanocosmos.de/nanoplayer/api/release/nanoplayer.5.min.js?20210127"></script>
    <script>
    var player;
    var defaultUrl = "rtmp://bintu-play.nanocosmos.de/play"; 
    var defaultServer = {
        "websocket": "wss://bintu-h5live.nanocosmos.de:443/h5live/stream",
        "hls": "https://bintu-h5live.nanocosmos.de:443/h5live/http/playlist.m3u8",
        "progressive": "https://bintu-h5live.nanocosmos.de:443/h5live/http/stream.mp4",
        "webtransport": "https://bintu-h5live.nanocosmos.de:443/h5live/stream/stream.mp4" // important for MOQ playback

    }; 
    var streamNames = [ 
        "[your_streamname]"
    ]; 
    var config = {
        "source": {
            "startIndex": 0,
            "entries": [
                {
                    "index": 0,
                    "h5live": {
                        "server": defaultServer,
                        "rtmp": {
                            "url"        : defaultUrl,
                            "streamname" : streamNames[0]
                        }
                    }
                }
            ]
        },
        "playback": {
            "autoplay" : true,
            "automute" : true,
            "muted"    : false
        },
        "style": {
            "width"                : "auto",
            "height"               : "auto",
            "controls"             : true,
            "interactive"          : true,
            "view"                 : true,
            "scaling"              : "letterbox",
            "keepFrame"            : true,
            "displayAudioOnly"     : true,
            "audioPlayer"          : false,
            "displayMutedAutoplay" : true,
            "backgroundColor"      : "rgb(237,125,14)",
            "fullScreenControl"    : true,
            "centerView"           : true,
            "symbolColor"          : "#FFF",
            "controlBarColor"      : "rgba(237,125,14,0.8)",
            "buttonAnimation"      : false,
            "buttonHighlighting"   : true,
            "buttonCursor"         : "grab",
            "poster"               : ""
        },
    };
    document.addEventListener("DOMContentLoaded", function () {
        player = new NanoPlayer("playerDiv");
        player.setup(config).then(function (config) {
            console.log("setup success");
            console.log("config: " + JSON.stringify(config, undefined, 4));
        }, function (error) {
            alert(error.message);
        });
    });
    </script>
```
