export interface HeroPortalControls {
  position: {
    x: number;
    y: number;
    z: number;
  };
  rotation: {
    x: number;
    y: number;
    z: number;
  };
  scale: number;
  opacity: number;
  scrollProgress: number;
}

export const createHeroPortalControls = (): HeroPortalControls => ({
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  scale: 1,
  opacity: 1,
  scrollProgress: 0,
});

export const resetHeroPortalControls = (controls: HeroPortalControls) => {
  Object.assign(controls.position, { x: 0, y: 0, z: 0 });
  Object.assign(controls.rotation, { x: 0, y: 0, z: 0 });
  controls.scale = 1;
  controls.opacity = 1;
  controls.scrollProgress = 0;
};
