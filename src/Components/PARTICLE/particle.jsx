import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const init = (engine) => loadSlim(engine);

const options = {
  fullScreen: { enable: false },
  fpsLimit: 60,
  detectRetina: true,
  interactivity: {
    events: { onHover: { enable: true, mode: "repulse" }, resize: true },
    modes: { repulse: { distance: 120, duration: 0.4 } },
  },
  particles: {
    color: { value: "#ffffff" },
    links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.18, width: 1 },
    move: { enable: true, speed: 1, outModes: { default: "bounce" } },
    number: { value: 60, density: { enable: true, area: 900 } },
    opacity: { value: 0.25 },
    shape: { type: "circle" },
    size: { value: { min: 1, max: 4 } },
  },
};

const ParticleBackground = () => <Particles id="particles" init={init} options={options} />;

export default ParticleBackground;
