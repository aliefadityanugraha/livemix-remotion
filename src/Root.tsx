import React from 'react';
import { Composition, Still } from 'remotion';
import {
  Episode1LiveMix,
  Slide1OverviewView,
  Slide2SwitcherView,
  Slide3OutputsView,
} from './episodes/Episode1LiveMix';
import {
  Episode2NoTiers,
  Ep2Slide1FeaturesView,
  Ep2Slide2SystemSafeView,
  Ep2Slide3SummaryView,
} from './episodes/Episode2NoTiers';
import {
  Episode3CrossPlatform,
  Ep3Slide1CompareView,
  Ep3Slide2WorkflowView,
  Ep3Slide3AlphaNoteView,
} from './episodes/Episode3CrossPlatform';
import {
  Episode4DualFormat,
  Ep4Slide1ModesView,
  Ep4Slide2SafeZoneView,
  Ep4Slide3SummaryView,
} from './episodes/Episode4DualFormat';
import {
  Episode5NetworkMonitor,
  Ep5Slide1SignalView,
  Ep5Slide2ReconnectView,
  Ep5Slide3SummaryView,
} from './episodes/Episode5NetworkMonitor';
import {
  Episode6StudioUtilities,
  Ep6Slide1ControllerView,
  Ep6Slide2SlidesStingerView,
  Ep6Slide3SummaryView,
} from './episodes/Episode6StudioUtilities';
import {
  Episode7MigrationAudio,
  Ep7Slide1TemplatesView,
  Ep7Slide2AudioMixerView,
  Ep7Slide3SummaryView,
} from './episodes/Episode7MigrationAudio';
import {
  Episode8HonestAlpha,
  Ep8Slide1TradeOffsView,
  Ep8Slide2BuildInPublicView,
  Ep8Slide3FinaleView,
} from './episodes/Episode8HonestAlpha';
import {
  Episode9Alpha8Release,
  Ep9Slide1RemoteTallyView,
  Ep9Slide2RedesignView,
  Ep9Slide3InstallerView,
} from './episodes/Episode9Alpha8Release';
import { COMPOSITION_IDS, EP9_VIDEO, VIDEO } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={COMPOSITION_IDS.episode1}
        component={Episode1LiveMix}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Photo-slide stills for TikTok carousel export */}
      <Still
        id={COMPOSITION_IDS.slide1Full}
        component={() => <Slide1OverviewView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.slide2Switcher}
        component={() => <Slide2SwitcherView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.slide3Outputs}
        component={() => <Slide3OutputsView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 2 — Tanpa Kasta Edisi */}
      <Composition
        id={COMPOSITION_IDS.episode2}
        component={Episode2NoTiers}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep2Slide1Features}
        component={() => <Ep2Slide1FeaturesView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep2Slide2SystemSafe}
        component={() => <Ep2Slide2SystemSafeView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep2Slide3Summary}
        component={() => <Ep2Slide3SummaryView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 3 — Mac Juga Kebagian */}
      <Composition
        id={COMPOSITION_IDS.episode3}
        component={Episode3CrossPlatform}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep3Slide1Compare}
        component={() => <Ep3Slide1CompareView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep3Slide2Workflow}
        component={() => <Ep3Slide2WorkflowView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep3Slide3AlphaNote}
        component={() => <Ep3Slide3AlphaNoteView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 4 — Live 16:9 & 9:16 Bareng */}
      <Composition
        id={COMPOSITION_IDS.episode4}
        component={Episode4DualFormat}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep4Slide1Modes}
        component={() => <Ep4Slide1ModesView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep4Slide2SafeZone}
        component={() => <Ep4Slide2SafeZoneView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep4Slide3Summary}
        component={() => <Ep4Slide3SummaryView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 5 — Sinyal Aman & Anti Panik */}
      <Composition
        id={COMPOSITION_IDS.episode5}
        component={Episode5NetworkMonitor}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep5Slide1Signal}
        component={() => <Ep5Slide1SignalView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep5Slide2Reconnect}
        component={() => <Ep5Slide2ReconnectView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep5Slide3Summary}
        component={() => <Ep5Slide3SummaryView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 6 — Fitur Studio Bikin Ringkas */}
      <Composition
        id={COMPOSITION_IDS.episode6}
        component={Episode6StudioUtilities}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep6Slide1Controller}
        component={() => <Ep6Slide1ControllerView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep6Slide2SlidesStinger}
        component={() => <Ep6Slide2SlidesStingerView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep6Slide3Summary}
        component={() => <Ep6Slide3SummaryView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 7 — Pindahan Lebih Mulus */}
      <Composition
        id={COMPOSITION_IDS.episode7}
        component={Episode7MigrationAudio}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep7Slide1Templates}
        component={() => <Ep7Slide1TemplatesView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep7Slide2AudioMixer}
        component={() => <Ep7Slide2AudioMixerView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep7Slide3Summary}
        component={() => <Ep7Slide3SummaryView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 8 — Jujur Soal Status Alpha (Finale) */}
      <Composition
        id={COMPOSITION_IDS.episode8}
        component={Episode8HonestAlpha}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep8Slide1TradeOffs}
        component={() => <Ep8Slide1TradeOffsView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep8Slide2BuildInPublic}
        component={() => <Ep8Slide2BuildInPublicView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep8Slide3Finale}
        component={() => <Ep8Slide3FinaleView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Episode 9 — Update Besar v0.0.1-alpha.8 */}
      <Composition
        id={COMPOSITION_IDS.episode9}
        component={Episode9Alpha8Release}
        durationInFrames={EP9_VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Still
        id={COMPOSITION_IDS.ep9Slide1RemoteTally}
        component={() => <Ep9Slide1RemoteTallyView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep9Slide2Redesign}
        component={() => <Ep9Slide2RedesignView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Still
        id={COMPOSITION_IDS.ep9Slide3Installer}
        component={() => <Ep9Slide3InstallerView staticMode />}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
