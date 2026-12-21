# Dot Motion Lab

An independent Rive motion study by Shuvra Sengupta. Switch between Dew, Alfred and Todd, try the states and expressions, or play the sample scene.

## Try it in your browser

[Open Dot Motion Lab](https://byshuvra.github.io/dot-motion-lab/)

No download, installation, or sign-in. On desktop, the selected avatar replaces the pointer inside the demo. Click a control to hear the sounds.

<details>
<summary>Run a local copy on Mac or Windows</summary>


Download the repository ZIP or clone it, then open this folder in Terminal or PowerShell. With Python 3 installed, run:

- macOS: `python3 -m http.server 8844 --bind 127.0.0.1`
- Windows: `py -m http.server 8844 --bind 127.0.0.1`

Open <http://127.0.0.1:8844/demo/> in Chrome or Edge. An internet connection is needed to load the pinned Rive runtime. Use a mouse or trackpad: the selected avatar replaces the regular pointer inside the demo, including on its controls. It does not install a system-wide cursor. Touch and system Reduce Motion have fallbacks. Click a control first to allow browser audio.

The signed V33 runtime export lives in `demo/assets/MotionLab.riv`. The editable project stays in Rive. The bundled DM Sans font is covered by the included SIL Open Font License. See [credits](docs/credits.txt) for asset attributions. The artwork and audio are not licensed here for redistribution.

</details>
