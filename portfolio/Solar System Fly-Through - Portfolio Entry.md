# Solar System Fly-Through

- Name: Solar System Fly-Through
- Kind: Cinematic 3D film
- Year: 2026

## Card description

A three minute flight past nine worlds, from the surface of the Sun to the far side of Neptune. Nothing was filmed. A program draws every frame in a web browser, one at a time, and can draw any frame again exactly the same.

## Tags

- Three.js
- WebGL shaders
- Short film

## One line

One unbroken flight from the Sun to Neptune, drawn frame by frame in a browser.

## Figures

| Number | Label | Where it comes from |
|---|---|---|
| 9 | worlds, each seen whole and from just above its surface | `config/showcase.json` (stops) |
| 5,400 | frames in the three minute film, thirty for each second | `config/showcase.json` (film) |
| 19 | spoken lines, each word shown at the moment it is said | `src/subs/cues.json` |
| 60 | scored review rounds | `scorecards/` (round-001 to round-060) |

## The problem

A flight through the solar system is usually cut together from separate shots. This one had to be a single flight with no cut between worlds: nine very different worlds, each matching a picture that was approved before any code was written, all drawn by one program that runs in a web browser.

Each world also had to hold up twice in the same shot. First whole, from far away. Then from just above its surface.

## What was built

A program that draws the solar system as one continuous flight. The camera comes to a world, holds, dives to the surface, rises and leaves for the next. It does that nine times, from the Sun to Neptune, then keeps going and looks back. The worlds, their weather and their light are written as shader code. Nothing is filmed.

The film is not a recording of a screen. Every frame is drawn on its own, as the average of many samples spread across each pixel and across the time the shutter is open. That gives real motion blur, and it means any frame can be drawn again, exactly the same, at any size. The film was made at 1920 by 1080 and thirty frames a second, and the same program draws it again at 3840 by 2160 and sixty frames a second.

A narration of nineteen lines runs over one piece of music. Each word comes onto the screen at the moment it is spoken, on a haze of violet, with no box around the words.

## Decisions

1. Pictures first. Every world had two approved pictures before any code: one of the whole world, one from just above its surface. The code was written to match them, and the review rounds judged the film beside them.
2. One flight, no cuts. The camera never lands and there is no cut between worlds. The change from the whole world to its surface happens at the peak of each dive, with nothing covering it, while the place stays in view.
3. Every frame drawn on its own. The film is drawn one frame at a time and is not captured from a running screen. The same frame comes out the same every time, so the film can be drawn again at a larger size without changing the cut.
4. Motion blur from the shutter. A frame is the average of its samples, each placed at its own moment while the shutter is open. The sky is drawn at the middle of the shutter, so stars stay points while the camera turns.
5. Words without a box. The subtitles sit on a soft violet haze and each word appears as it is spoken, so the picture stays whole under them.

## Built with

- Picture: Three.js, WebGL, GLSL shaders, TypeScript
- Motion: GSAP for the camera rig, a fixed seed for every random value
- Film: frame by frame capture in the browser with WebCodecs, FFmpeg for the joins
- Build and tests: Vite, Vitest, Playwright
- Sound: narration, one music track, subtitles timed to each spoken word

## Pictures and video

| File | Alt text | Caption |
|---|---|---|
| Solar System Fly-Through - Portfolio Screenshot - 1600x800.webp | The whole Sun as a granulated orange globe with dark spots, a bright corona and loops of plasma, stars behind. | The Sun, whole: the first frame of the card video. |
| Solar System Fly-Through - Portfolio Looping Video - 1600x800.mp4 | The Sun holds for a moment, then the camera flies to Mercury, which grows from a point to a cratered, half lit globe with the Sun behind it. | Seven seconds; it starts over. |
| Solar System Fly-Through - Poster - 1920x1080.webp | Saturn fills the frame with its rings tilted toward the camera and a small moon above. | Saturn, held whole, shown before the film plays. |
| Solar System Fly-Through - Portfolio Video - 1920x1080.mp4 | The whole film: a three minute flight past nine worlds, from the surface of the Sun to the far side of Neptune, with narration, music and each word on screen as it is spoken. | The film, three minutes, with its sound and its subtitles. |
| Solar System Fly-Through - Portfolio Still 01 - Sun whole view - 1920x1080.webp | The whole Sun as a granulated orange sphere with dark spots, a ragged corona and loops of plasma at its edge. | The Sun, whole, as the flight begins to pull away. |
| Solar System Fly-Through - Portfolio Still 02 - Earth whole view - 1920x1080.webp | Earth from space with the Americas under swirls of cloud, a green aurora on its upper edge and the Moon small beyond it. | Earth, whole, with its aurora and the Moon beyond. |
| Solar System Fly-Through - Portfolio Still 03 - Mars surface view - 1920x1080.webp | A low flight over a canyon system on Mars, with layered cliffs in rust and shadow under a dusty horizon. | Mars from just above its canyons, in dusty light. |
| Solar System Fly-Through - Portfolio Still 04 - Jupiter whole view - 1920x1080.webp | Jupiter with cream and rust bands and its great red storm, a small moon and its shadow beside it, the Milky Way behind. | Jupiter, whole, with one moon and its shadow crossing. |
| Solar System Fly-Through - Portfolio Still 05 - Neptune whole view - 1920x1080.webp | Neptune as a deep blue world with white streaks of cloud, a pale moon to its left and the Sun as a small bright star. | Neptune, whole, with the Sun reduced to a star. |

## Live address

How it's made: https://www.perplexity.ai/computer/a/solar-system-fly-through-revie-JcnDqi9ISLC3WVLFqVx59w#review

The page opens on the finished film with its sound and its subtitles, then shows the nine worlds beside the pictures they were built from and how the film was made.
