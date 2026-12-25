import {Acaizinho} from './compositions/Acaizinho';
import {AcaizinhoEncerramento} from './compositions/AcaizinhoEncerramento';
import {DURATION as durationAcai, LOGO_FRAMES as logoAcai} from './acaizinho/timeline';
import {SportCar} from './compositions/SportCar';
import {DURATION as durationSC, LOGO_FRAMES as logoSC, comoChegar} from './sportcar/timeline';
import {volvo} from './sportcar/volvo';
import {OticaDescontaoV6} from './compositions/OticaDescontaoV6';
import {duration as durationV6} from './v6/timeline';
import {Composition} from 'remotion';
import {VideoBase} from './compositions/VideoBase';
import metadata from './media/source-metadata.json';
import {OticaDescontao} from './compositions/OticaDescontao';
import {OticaDescontaoV3} from './compositions/OticaDescontaoV3';
import {OticaDescontaoV4} from './compositions/OticaDescontaoV4';
import {duration as durationV4} from './v4/timeline';
import {OticaDescontaoV5} from './compositions/OticaDescontaoV5';
import {duration as durationV5} from './v5/timeline';
import {PlanoVisionario} from './compositions/PlanoVisionario';
import {DURATION as durationPV} from './pv/timeline';
import {PlanoVisionarioV3} from './compositions/PlanoVisionarioV3';
import {PlanoVisionarioV1SfxStem, PlanoVisionarioV2, PlanoVisionarioV2SfxStem} from './compositions/PlanoVisionarioV2';

export const RemotionRoot = () => (
 <>
  <Composition
    id="VideoBase"
    component={VideoBase}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={Math.ceil(metadata.durationSeconds * 30)}
  />
  <Composition id="OticaDescontaoMotionV2" component={OticaDescontao} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(metadata.durationSeconds * 30)}/>
  <Composition id="OticaDescontaoMotionV3" component={OticaDescontaoV3} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(metadata.durationSeconds * 30)}/>
  <Composition id="OticaDescontaoMotionV4" component={OticaDescontaoV4} width={1080} height={1920} fps={30} durationInFrames={durationV4}/>
  <Composition id="OticaDescontaoMotionV5" component={OticaDescontaoV5} width={1080} height={1920} fps={30} durationInFrames={durationV5}/>
 <Composition id="OticaDescontaoMotionV6" component={OticaDescontaoV6} durationInFrames={durationV6} fps={30} width={1080} height={1920}/>
 <Composition id="PlanoVisionarioV1" component={PlanoVisionario} durationInFrames={durationPV} fps={30} width={1080} height={1920}/>
 <Composition id="PlanoVisionarioV2" component={PlanoVisionarioV2} durationInFrames={durationPV} fps={30} width={1080} height={1920}/>
 <Composition id="PlanoVisionarioV2SfxStem" component={PlanoVisionarioV2SfxStem} durationInFrames={durationPV} fps={30} width={1080} height={1920}/>
 <Composition id="PlanoVisionarioV1SfxStem" component={PlanoVisionarioV1SfxStem} durationInFrames={durationPV} fps={30} width={1080} height={1920}/>
 <Composition id="PlanoVisionarioV3" component={PlanoVisionarioV3} durationInFrames={durationPV} fps={30} width={1080} height={1920}/>
 <Composition id="SportCarComoChegar" component={SportCar} defaultProps={{edit: comoChegar}} durationInFrames={durationSC} fps={60} width={1080} height={1920}/>
 <Composition id="SportCarVolvo" component={SportCar} defaultProps={{edit: volvo}} durationInFrames={volvo.sourceFrames + logoSC} fps={60} width={1080} height={1920}/>
 <Composition id="AcaizinhoReels" component={Acaizinho} durationInFrames={durationAcai} fps={60} width={1080} height={1920}/>
 <Composition id="AcaizinhoEncerramento" component={AcaizinhoEncerramento} durationInFrames={logoAcai} fps={60} width={1080} height={1920}/></>
);
