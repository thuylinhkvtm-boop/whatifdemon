import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { B, ShotCam, Sfx, Stage, ramp } from "../../../src/whatif/v2/kit2";
import forms from "../database/forms.json";
import {
  actors,
  actionX,
  sampleMotion,
  type ActorId,
  type AnimationId,
} from "./actors";
import { Arena, Energy, Performer, stageGradient } from "./stage";
import { Tag, heavy, shadow } from "./graphics";
import { cameras, themes, type CameraId, type ThemeId } from "./presets";

export function formById(id: string) {
  const form = forms.find((item) => item.id === id);
  if (!form) throw new Error("Unknown form " + id);
  return form;
}
export function FormShowcase({
  formId,
  allowUltimate = false,
}: {
  formId: string;
  allowUltimate?: boolean;
}) {
  const t = useCurrentFrame(),
    { fps } = useVideoConfig();
  const form = formById(formId);
  if (form.isUltimate && !allowUltimate)
    throw new Error("Ultimate requires explicit showcase approval");
  const seconds = t / fps,
    p = seconds / form.revealDuration;
  const motion = form.animationId as AnimationId,
    theme = form.vfxPresetId as ThemeId;
  const x = -0.38 + actionX(motion, p);
  const energy = ramp(p, 0.22, 0.44) * (1 - ramp(p, 0.56, 0.83));
  const actor = form.characterId as ActorId;
  const impactAt = form.revealDuration * B * 0.45;
  return (
    <AbsoluteFill>
      <Stage bloom={0.55} vignette={0.32}>
        <ShotCam
          f={seconds * B}
          end={form.revealDuration * B}
          shots={[{ ...cameras[form.cameraPresetId as CameraId], at: 0 }]}
        />
        <Arena
          energy={theme}
          challenge={false}
          t={seconds * B}
          hit={energy}
          impactAt={impactAt}
        />
        <Performer
          id={actor}
          x={x}
          pose={sampleMotion(motion, p)}
          prop={{ reveal: 1, color: themes[theme].core }}
        />
        <Energy
          theme={theme}
          at={[x + 0.42, 0.57, 0.16]}
          t={seconds * B}
          hit={energy}
          impactAt={impactAt}
          pattern={motion}
        />
      </Stage>
      {stageGradient}
      <div
        style={{
          position: "absolute",
          left: 55,
          bottom: 57,
          color: themes[theme].core,
          fontFamily: heavy,
          fontSize: 37,
          textShadow: shadow,
        }}
      >
        <Tag color={themes[theme].color}>
          {form.canonFormName.toUpperCase()}
          {form.variant ? " · " + form.variant.toUpperCase() : ""}
        </Tag>
        {form.adaptationName.toUpperCase()}
      </div>
      <Sequence
        name={actors[actor].name + " / " + form.adaptationName}
        layout="none"
      >
        <Sfx
          list={[
            {
              at: impactAt,
              file: form.sfxPresetId
                .split("/")
                .at(-1)!
                .replace(/\.wav$/, ""),
              volume: 0.82,
            },
          ]}
        />
      </Sequence>
    </AbsoluteFill>
  );
}
