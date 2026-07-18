import WandererRig from "./rig";
import "./poses.css";

export const WANDERER_POSES = ["perch", "leap", "swing", "land", "wrist-check"] as const;
export type WandererPose = (typeof WANDERER_POSES)[number];

/**
 * A posed Wanderer (§3.1). The pose is a static CSS class (poses.css) rotating
 * the rig's joints — server-safe, identical under reduced motion. Scenes
 * animate ONLY the element wrapping this component; pose changes mid-film are
 * opacity crossfades between two posed copies, never joint tweens.
 *
 * `flip` mirrors the figure to face viewer-left. The svg overflows its
 * viewBox on purpose: raised arms escape the 200x320 box.
 */
export function Wanderer({
  pose,
  flip = false,
  className = "",
}: {
  pose: WandererPose;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div data-wanderer className={`pose-${pose} ${className}`}>
      <WandererRig
        className={`h-full w-auto overflow-visible ${flip ? "-scale-x-100" : ""}`}
      />
    </div>
  );
}
