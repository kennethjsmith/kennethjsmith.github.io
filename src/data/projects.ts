export type Project = {
  title: string
  description: string
  tags: string[]
  /** Makes the whole card a link when set. */
  url?: string
  /** Label for the link at the bottom of the card. */
  cta?: string
  /** Small image shown above the title. */
  icon?: string
}

export const projects: Project[] = [
  {
    title: 'Claude Dock',
    description:
      'A hidden sidebar for Claude Code sessions in macOS Terminal. A tab peeks out of the screen edge when a session needs an approval or an answer, and stays until I deal with it.',
    tags: ['Swift', 'SwiftUI', 'macOS'],
    url: 'https://github.com/kennethjsmith/claude-dock',
    cta: 'View on GitHub →',
  },
  {
    title: 'Kikitori',
    description:
      'Karaoke-style Japanese subtitles for learning from anime in your own Jellyfin library: each word lights up as it is spoken, with furigana and a hover dictionary. Speech recognition runs locally.',
    tags: ['Python', 'Whisper', 'MLX', 'Jellyfin'],
    url: 'https://github.com/kennethjsmith/kikitori',
    cta: 'View on GitHub →',
    icon: '/assets/kikitori.png',
  },
  {
    title: 'Cooldown',
    description:
      'A Mac menu-bar app that reads a Bluetooth infrared thermometer: live temperature, a desktop widget, a cooldown graph and sound cues. I worked out the device protocol and wrote it up.',
    tags: ['Swift', 'SwiftUI', 'Core Bluetooth'],
    url: 'https://github.com/kennethjsmith/cooldown',
    cta: 'View on GitHub →',
    icon: '/assets/cooldown.png',
  },
  {
    title: 'Pipes 2026',
    description:
      'A modern take on the classic 3D Pipes screensaver for macOS, built with SceneKit: swept bends, glowing pipe heads, bloom and an orbiting camera.',
    tags: ['Swift', 'SceneKit', 'macOS'],
    url: 'https://github.com/kennethjsmith/pipes-2026',
    cta: 'View on GitHub →',
    icon: '/assets/pipes.png',
  },
  {
    title: 'Twinkly Studio',
    description:
      'Pushes pixel-art GIFs to Twinkly Squares LED panels over their local API, from a Mac or as a Home Assistant app, with a web page for the library, brightness, speed and color.',
    tags: ['Python', 'Home Assistant', 'LEDs'],
    url: 'https://github.com/kennethjsmith/twinkly-studio',
    cta: 'View on GitHub →',
    icon: '/assets/plasma.gif',
  },
  {
    title: 'Ikebana',
    description:
      'A top-down roguelike for the browser, co-developed in JavaScript. It won awards in our cohort. I worked on collisions, performance and a lot of the art.',
    tags: ['JavaScript', 'Canvas', 'Game dev'],
    url: 'https://kennethjsmith.github.io/ikebana/',
    cta: 'Play it →',
    icon: '/assets/goop.gif',
  },
]
