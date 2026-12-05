import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';

const vertexShader = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uIntensity;

  void main() {
    vec2 st = gl_FragCoord.xy / max(uResolution.xy, vec2(1.0));
    vec2 centered = st - 0.5;
    centered.x *= uResolution.x / max(uResolution.y, 1.0);

    vec2 mouseOffset = (uMouse - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    float dist = length(centered - mouseOffset);

    // Cloth undulation + cursor ripple
    float waveA = sin(centered.x * 5.5 + uTime * 0.85 + centered.y * 2.8);
    float waveB = cos(centered.y * 6.5 - uTime * 0.65 + dist * 4.5);
    float ripple = sin(dist * 14.0 - uTime * 2.4) * exp(-dist * 1.8);

    float cloth = (waveA * 0.5 + waveB * 0.5) * 0.65 + ripple * 0.75 * uIntensity;

    // Alabaster (#F5F2EB) to richer warm stone (#DDD3C0) so movement reads clearly
    vec3 alabaster = vec3(0.961, 0.949, 0.922);
    vec3 warmStone = vec3(0.867, 0.827, 0.753);
    vec3 charcoalTint = vec3(0.078, 0.078, 0.075);

    float weave = abs(sin(st.x * uResolution.x * 0.35)) * abs(sin(st.y * uResolution.y * 0.35));
    vec3 base = mix(warmStone, alabaster, smoothstep(-0.65, 0.65, cloth));
    base = mix(base, charcoalTint, (1.0 - weave) * 0.04);

    gl_FragColor = vec4(base, 1.0);
  }
`;

export default function GegsAboutMotion({
  intensity = 1.0,
  className = '',
}) {
  const canvasHostRef = useRef(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      alpha: false,
      antialias: true,
    });
    const gl = renderer.gl;
    container.appendChild(gl.canvas);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: [0.5, 0.5] },
        uResolution: { value: [1, 1] },
        uIntensity: { value: intensityRef.current },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    let width = container.clientWidth || 1;
    let height = container.clientHeight || 1;
    let targetMouse = [0.5, 0.5];
    let currentMouse = [0.5, 0.5];

    const handleResize = () => {
      if (!container) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      renderer.setSize(width, height);
      program.uniforms.uResolution.value = [
        width * renderer.dpr,
        height * renderer.dpr,
      ];
    };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1.0 - (e.clientY - rect.top) / rect.height;
      targetMouse = [
        Math.min(Math.max(x, 0), 1),
        Math.min(Math.max(y, 0), 1),
      ];
    };

    const handlePointerLeave = () => {
      targetMouse = [0.5, 0.5];
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const update = (now) => {
      rafId = requestAnimationFrame(update);
      const elapsed = (now - startTime) * 0.001;

      currentMouse[0] += (targetMouse[0] - currentMouse[0]) * 0.08;
      currentMouse[1] += (targetMouse[1] - currentMouse[1]) * 0.08;

      program.uniforms.uTime.value = elapsed;
      program.uniforms.uMouse.value = currentMouse;
      program.uniforms.uIntensity.value = intensityRef.current;

      renderer.render({ scene: mesh });
    };

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (gl.canvas && gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={canvasHostRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}