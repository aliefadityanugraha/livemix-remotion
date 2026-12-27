export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 780, // 26 seconds @ 30fps
} as const;

export const TIMELINE = {
  hook: { from: 0, durationInFrames: 90 }, // 00:00–00:03
  overview: { from: 90, durationInFrames: 180 }, // 00:03–00:09
  switcher: { from: 270, durationInFrames: 180 }, // 00:09–00:15
  outputsAudio: { from: 450, durationInFrames: 180 }, // 00:15–00:21
  outro: { from: 630, durationInFrames: 150 }, // 00:21–00:26
} as const;

export const EP2_TIMELINE = {
  hookTiers: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  capabilities: { from: 120, durationInFrames: 210 }, // 00:04–00:11
  systemFriendly: { from: 330, durationInFrames: 210 }, // 00:11–00:18
  summary: { from: 540, durationInFrames: 120 }, // 00:18–00:22
  outro: { from: 660, durationInFrames: 120 }, // 00:22–00:26
} as const;

export const EP3_TIMELINE = {
  hook: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  compare: { from: 120, durationInFrames: 210 }, // 00:04–00:11
  workflow: { from: 330, durationInFrames: 210 }, // 00:11–00:18
  alphaNote: { from: 540, durationInFrames: 120 }, // 00:18–00:22
  outro: { from: 660, durationInFrames: 120 }, // 00:22–00:26
} as const;

export const EP4_TIMELINE = {
  hook: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  verticalEditor: { from: 120, durationInFrames: 210 }, // 00:04–00:11
  slotControls: { from: 330, durationInFrames: 210 }, // 00:11–00:18
  summary: { from: 540, durationInFrames: 120 }, // 00:18–00:22
  outro: { from: 660, durationInFrames: 120 }, // 00:22–00:26
} as const;

export const EP5_TIMELINE = {
  hook: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  signalMonitor: { from: 120, durationInFrames: 210 }, // 00:04–00:11
  reconnect: { from: 330, durationInFrames: 210 }, // 00:11–00:18
  summary: { from: 540, durationInFrames: 120 }, // 00:18–00:22
  outro: { from: 660, durationInFrames: 120 }, // 00:22–00:26
} as const;

export const EP6_TIMELINE = {
  hook: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  controller: { from: 120, durationInFrames: 210 }, // 00:04–00:11
  slidesStinger: { from: 330, durationInFrames: 210 }, // 00:11–00:18
  guardrails: { from: 540, durationInFrames: 120 }, // 00:18–00:22
  outro: { from: 660, durationInFrames: 120 }, // 00:22–00:26
} as const;

export const EP7_TIMELINE = {
  hook: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  templates: { from: 120, durationInFrames: 210 }, // 00:04–00:11
  audioMixer: { from: 330, durationInFrames: 210 }, // 00:11–00:18
  summary: { from: 540, durationInFrames: 120 }, // 00:18–00:22
  outro: { from: 660, durationInFrames: 120 }, // 00:22–00:26
} as const;

export const EP8_TIMELINE = {
  hook: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  tradeOffs: { from: 120, durationInFrames: 210 }, // 00:04–00:11
  buildInPublic: { from: 330, durationInFrames: 210 }, // 00:11–00:18
  seriesSummary: { from: 540, durationInFrames: 120 }, // 00:18–00:22
  outro: { from: 660, durationInFrames: 120 }, // 00:22–00:26
} as const;

export const EP9_VIDEO = {
  durationInFrames: 960, // 32 seconds @ 30fps
} as const;

export const EP9_TIMELINE = {
  hook: { from: 0, durationInFrames: 120 }, // 00:00–00:04
  remoteTally: { from: 120, durationInFrames: 180 }, // 00:04–00:10
  redesignAudio: { from: 300, durationInFrames: 180 }, // 00:10–00:16
  reselectClean: { from: 480, durationInFrames: 180 }, // 00:16–00:22
  templatesInstaller: { from: 660, durationInFrames: 150 }, // 00:22–00:27
  outro: { from: 810, durationInFrames: 150 }, // 00:27–00:32
} as const;

export const COLORS = {
  bg: '#0d131a',
  bgDeep: '#080c11',
  card: '#16202a',
  cardElevated: '#1d2a37',
  border: 'rgba(148, 163, 184, 0.22)',
  borderStrong: 'rgba(45, 212, 191, 0.48)',
  teal: '#2dd4bf',
  tealSoft: 'rgba(45, 212, 191, 0.16)',
  sky: '#38bdf8',
  skySoft: 'rgba(56, 189, 248, 0.16)',
  amber: '#fbbf24',
  amberSoft: 'rgba(251, 191, 36, 0.16)',
  previewOrange: '#f59e0b',
  programGreen: '#22c55e',
  tallyRed: '#ef4444',
  tallyRedSoft: 'rgba(239, 68, 68, 0.16)',
  textPrimary: '#f1f5f9',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
} as const;

export const SAFE_ZONE = {
  top: 140,
  bottom: 340,
  horizontal: 64,
} as const;

export const FONTS = {
  sans: '"Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"JetBrains Mono", "Cascadia Code", ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;

export const ASSETS = {
  icon: 'assets/livemix-icon.png',
  full: 'assets/image_97dd13.jpg',
  switcher: 'assets/slide-switcher.png',
  outputs: 'assets/slide-outputs.png',
  audio: 'assets/slide-audio.png',
  ep2Inputs: 'assets/slide-ep2-inputs.png',
  ep2BottomBar: 'assets/slide-ep2-bottombar.png',
  ep3Workspace: 'assets/slide-ep3-workspace.png',
  ep3Inputs: 'assets/slide-ep3-inputs.png',
  ep4Modes: 'assets/slide-ep4-modes.png',
  ep4StreamBar: 'assets/slide-ep4-streambar.png',
  ep5StatusBar: 'assets/slide-ep5-statusbar.png',
  ep5Overview: 'assets/slide-ep5-overview.png',
  ep6LowerThird: 'assets/slide-ep6-lowerthird.png',
  ep6TopControls: 'assets/slide-ep6-topcontrols.png',
  ep7Mixer: 'assets/slide-ep7-mixer.png',
  ep7Title: 'assets/slide-ep7-title.png',
  ep8Recap: 'assets/slide-ep8-recap.png',
  ep8Footer: 'assets/slide-ep8-footer.png',
  screenTransition: 'assets/screen-transition.png',
  screenInstantReplay: 'assets/screen-instant-replay.png',
  screenMulticorder1: 'assets/screen-multicorder-1.png',
  screenMulticorder2: 'assets/screen-multicorder-2.png',
  screenVertical1: 'assets/screen-vertical-1.png',
  screenVerticalEditor: 'assets/screen-vertical-editor.png',
  screenGtTitle: 'assets/screen-gt-title.png',
  alpha8Main: 'assets/alpha8-main.png',
  alpha8AudioSettings: 'assets/alpha8-audio-settings.png',
  alpha8Settings: 'assets/alpha8-settings.png',
  alpha8WebController: 'assets/alpha8-web-controller.png',
  alpha8RemoteWeb: 'assets/alpha8-remote-web.png',
  alpha8Title: 'assets/alpha8-title.png',
} as const;

export const COMPOSITION_IDS = {
  episode1: 'Episode1LiveMix',
  slide1Full: 'Slide1Full',
  slide2Switcher: 'Slide2Switcher',
  slide3Outputs: 'Slide3Outputs',
  episode2: 'Episode2LiveMix',
  ep2Slide1Features: 'Ep2Slide1Features',
  ep2Slide2SystemSafe: 'Ep2Slide2SystemSafe',
  ep2Slide3Summary: 'Ep2Slide3Summary',
  episode3: 'Episode3LiveMix',
  ep3Slide1Compare: 'Ep3Slide1Compare',
  ep3Slide2Workflow: 'Ep3Slide2Workflow',
  ep3Slide3AlphaNote: 'Ep3Slide3AlphaNote',
  episode4: 'Episode4LiveMix',
  ep4Slide1Modes: 'Ep4Slide1Modes',
  ep4Slide2SafeZone: 'Ep4Slide2SafeZone',
  ep4Slide3Summary: 'Ep4Slide3Summary',
  episode5: 'Episode5LiveMix',
  ep5Slide1Signal: 'Ep5Slide1Signal',
  ep5Slide2Reconnect: 'Ep5Slide2Reconnect',
  ep5Slide3Summary: 'Ep5Slide3Summary',
  episode6: 'Episode6LiveMix',
  ep6Slide1Controller: 'Ep6Slide1Controller',
  ep6Slide2SlidesStinger: 'Ep6Slide2SlidesStinger',
  ep6Slide3Summary: 'Ep6Slide3Summary',
  episode7: 'Episode7LiveMix',
  ep7Slide1Templates: 'Ep7Slide1Templates',
  ep7Slide2AudioMixer: 'Ep7Slide2AudioMixer',
  ep7Slide3Summary: 'Ep7Slide3Summary',
  episode8: 'Episode8LiveMix',
  ep8Slide1TradeOffs: 'Ep8Slide1TradeOffs',
  ep8Slide2BuildInPublic: 'Ep8Slide2BuildInPublic',
  ep8Slide3Finale: 'Ep8Slide3Finale',
  episode9: 'Episode9LiveMix',
  ep9Slide1RemoteTally: 'Ep9Slide1RemoteTally',
  ep9Slide2Redesign: 'Ep9Slide2Redesign',
  ep9Slide3Installer: 'Ep9Slide3Installer',
} as const;
