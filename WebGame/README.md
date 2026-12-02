# LOVE.exe — Browser edition

A self-contained, playable browser edition of the LOVE.exe visual novel. It uses the project's existing classroom artwork and replaceable SVG portrait placeholders. Story content lives in `game.js`; the visual theme lives in `style.css`.

## Play

Open `index.html` in a modern browser. For the most reliable save behavior, serve the `WebGame` folder locally (for example, with Python's built-in HTTP server) and open the local address. The game uses only browser storage and bundled assets; it does not send save data to a server. Three manual save slots and autosaves use `localStorage`.

## Story choices

The story uses seven chapters: Prologue and Chapters 1–6. Choice data accepts both flag lists and legacy flag maps so every answer button remains actionable. Chapter hubs allow conversations in any order. Responses update self-acceptance, openness, respect, and four relationship tracks. Endings: **Beyond Expectations**, **Different Paths**, and **Isolation**. The leak in Chapter 4 is Bastian's private message; Sam's trans identity is kept under Sam's control. Noa uses they/them in English and dey/deren in German; Sam's private information is never disclosed by the player without consequence. Romance is kept age-appropriate and non-explicit.

## Unity project status

The original Unity project is preserved in the project root. Its current editor version is **Unity 6000.3.8f1** (Unity 6.3), rather than the prompt's stated 6.6. It currently has one sample scene and two starter scripts. The desktop environment does not have a Unity Editor executable installed, so this folder cannot currently be exported as a Unity WebGL build or verified in the Unity editor. The playable browser edition is in `WebGame/`; it is not represented as a Unity WebGL build. To continue with Unity, open the project in a compatible Unity 6 editor, select the Web platform, and port/bring the browser edition into the Unity scene. No public hosting is configured.

## Contents

- `index.html` — game entry point
- `game.js` — chapter dialogue, choices, state, save slots, and endings
- `style.css` — responsive interface
- `Art/Backgrounds/Background_Klassenzimmer.jpg` — existing project artwork copy
- `Art/Characters/` — named, replaceable character portrait placeholders
