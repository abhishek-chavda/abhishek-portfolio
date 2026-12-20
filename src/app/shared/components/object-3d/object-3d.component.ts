import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  viewChild,
} from '@angular/core';

export type Object3dKind = 'moon' | 'brick' | 'smiley' | 'cursor';

const KIND_INDEX: Record<Object3dKind, number> = {
  moon: 0,
  brick: 1,
  smiley: 2,
  cursor: 3,
};

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
out vec4 fragColor;
in vec2 vUv;
uniform float uTime;
uniform vec2 uRotation;
uniform float uKind;
uniform vec2 uResolution;

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float sdSphere(vec3 p, float r) { return length(p) - r; }

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float sdCylinder(vec3 p, float r, float h) {
  vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}

float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float extrude(float d2, float z, float depth) {
  vec2 w = vec2(d2, abs(z) - depth);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0));
}

float moon(vec3 p) {
  float outer = sdSphere(p, 0.72);
  float cut = sdSphere(p - vec3(0.34, 0.22, 0.18), 0.62);
  return max(outer, -cut);
}

float brick(vec3 p) {
  float body = sdRoundBox(p, vec3(0.58, 0.34, 0.42), 0.06);
  float studs = 1e5;
  for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 2; j++) {
      vec3 c = vec3(-0.28 + float(i) * 0.56, 0.43, -0.2 + float(j) * 0.4);
      studs = min(studs, sdCylinder(p - c, 0.15, 0.09));
    }
  }
  return min(body, studs);
}

float smiley(vec3 p) {
  float disc = sdCylinder(p.xzy, 0.68, 0.08);
  float rim = sdTorus(p.xzy, vec2(0.68, 0.075));
  float eyeL = sdSphere((p - vec3(-0.23, 0.16, 0.1)) * vec3(1.0, 0.62, 1.0), 0.105);
  float eyeR = sdSphere((p - vec3(0.23, 0.16, 0.1)) * vec3(1.0, 0.62, 1.0), 0.105);
  vec2 q = p.xy - vec2(0.0, 0.08);
  float smileRing = abs(length(q) - 0.38) - 0.045;
  float smile = extrude(max(smileRing, q.y + 0.06), p.z - 0.1, 0.035);
  float face = max(disc, -min(eyeL, eyeR));
  face = max(face, -smile);
  return min(face, rim);
}

float cursorShape(vec2 p) {
  // Arrow polygon approximated by distance to its outline and interior via half planes.
  vec2 a = vec2(-0.32, 0.62);
  vec2 b = vec2(-0.32, -0.52);
  vec2 c = vec2(-0.04, -0.25);
  vec2 d = vec2(0.14, -0.64);
  vec2 e = vec2(0.34, -0.54);
  vec2 f = vec2(0.16, -0.16);
  vec2 g = vec2(0.52, -0.16);

  float outline = sdSegment(p, a, b);
  outline = min(outline, sdSegment(p, b, c));
  outline = min(outline, sdSegment(p, c, d));
  outline = min(outline, sdSegment(p, d, e));
  outline = min(outline, sdSegment(p, e, f));
  outline = min(outline, sdSegment(p, f, g));
  outline = min(outline, sdSegment(p, g, a));

  // winding test
  float inside = 0.0;
  vec2 pts[7];
  pts[0] = a; pts[1] = b; pts[2] = c; pts[3] = d; pts[4] = e; pts[5] = f; pts[6] = g;
  bool hit = false;
  for (int i = 0, j = 6; i < 7; j = i++) {
    vec2 pi = pts[i];
    vec2 pj = pts[j];
    if (((pi.y > p.y) != (pj.y > p.y)) && (p.x < (pj.x - pi.x) * (p.y - pi.y) / (pj.y - pi.y) + pi.x)) {
      hit = !hit;
    }
  }
  inside = hit ? -outline : outline;
  return inside;
}

float cursor(vec3 p) {
  float d = extrude(cursorShape(p.xy), p.z, 0.12);
  return d - 0.035;
}

float map(vec3 p) {
  if (uKind < 0.5) return moon(p);
  if (uKind < 1.5) return brick(p);
  if (uKind < 2.5) return smiley(p);
  return cursor(p);
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.0015, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

vec3 palette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(6.28318 * (c * t + d));
}

void main() {
  vec2 uv = vUv;
  uv.x *= uResolution.x / uResolution.y;

  vec3 ro = vec3(0.0, 0.0, 3.2);
  vec3 rd = normalize(vec3(uv * 0.72, -1.6));

  float t = 0.0;
  bool hit = false;
  vec3 p = ro;
  for (int i = 0; i < 90; i++) {
    p = ro + rd * t;
    vec3 q = p;
    q.xz *= rot(uRotation.x);
    q.yz *= rot(uRotation.y);
    if (uKind > 0.5 && uKind < 1.5) {
      q.xz *= rot(0.65);
      q.yz *= rot(-0.35);
    }
    if (uKind > 2.5) {
      q.xy *= rot(-0.18);
    }
    float d = map(q);
    if (d < 0.001) {
      hit = true;
      p = q;
      break;
    }
    t += d * 0.85;
    if (t > 7.0) break;
  }

  if (!hit) {
    fragColor = vec4(0.0);
    return;
  }

  vec3 n = normalAt(p);
  vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
  vec3 lightDir = normalize(vec3(-0.5, 0.8, 0.9));
  vec3 lightDir2 = normalize(vec3(0.8, -0.3, 0.6));
  float diff = max(dot(n, lightDir), 0.0);
  float diff2 = max(dot(n, lightDir2), 0.0);
  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.4);
  vec3 refl = reflect(-lightDir, n);
  float spec = pow(max(dot(refl, viewDir), 0.0), 48.0);
  float spec2 = pow(max(dot(reflect(-lightDir2, n), viewDir), 0.0), 24.0);

  vec3 base;
  vec3 rim;
  if (uKind < 0.5) {
    base = mix(vec3(0.02, 0.18, 0.75), vec3(0.1, 0.65, 1.0), diff);
    rim = vec3(0.55, 0.95, 1.0);
  } else if (uKind < 1.5) {
    base = palette(n.x * 0.35 + n.y * 0.25 + uTime * 0.03, vec3(0.55), vec3(0.45), vec3(1.0), vec3(0.0, 0.33, 0.67));
    base = mix(base, vec3(0.85, 0.2, 0.75), 0.35) * (0.35 + 0.75 * diff);
    rim = vec3(0.75, 0.85, 1.0);
  } else if (uKind < 2.5) {
    base = mix(vec3(0.25, 0.02, 0.35), vec3(0.85, 0.12, 0.85), diff * 0.8 + fresnel);
    rim = vec3(1.0, 0.45, 1.0);
  } else {
    base = palette(n.y * 0.4 + n.x * 0.3 + 0.2, vec3(0.5), vec3(0.45), vec3(1.0), vec3(0.55, 0.25, 0.75));
    base *= 0.4 + 0.7 * diff;
    rim = vec3(0.8, 0.75, 1.0);
  }

  vec3 color = base + rim * fresnel * 0.9 + vec3(1.0) * spec * 0.95 + rim * spec2 * 0.35 + vec3(0.08) * diff2;
  float alpha = clamp(0.72 + fresnel * 0.4 + spec, 0.0, 1.0);
  if (uKind > 1.5 && uKind < 2.5) {
    alpha = 1.0;
  }
  fragColor = vec4(color * alpha, alpha);
}
`;

@Component({
  selector: 'app-object-3d',
  templateUrl: './object-3d.component.html',
  styleUrl: './object-3d.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Object3dComponent {
  public readonly kind = input.required<Object3dKind>();
  public readonly interactive = input(true);

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender((): void => this.start());
  }

  private start(): void {
    const canvas = this.canvasRef().nativeElement;
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) {
      canvas.style.display = 'none';
      return;
    }

    const compile = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertex = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) {
      canvas.style.display = 'none';
      return;
    }

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = 'none';
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uRotation = gl.getUniformLocation(program, 'uRotation');
    const uKind = gl.getUniformLocation(program, 'uKind');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    gl.uniform1f(uKind, KIND_INDEX[this.kind()]);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let visible = true;
    let frame = 0;
    const started = performance.now();

    const resize = (): void => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    };

    const draw = (now: number): void => {
      resize();
      const time = (now - started) / 1000;
      current.x += (pointer.x - current.x) * 0.08;
      current.y += (pointer.y - current.y) * 0.08;
      const idleY = reduced ? 0 : Math.sin(time * 0.7) * 0.28;
      const idleX = reduced ? 0 : Math.sin(time * 0.5) * 0.12;
      gl.uniform1f(uTime, reduced ? 0 : time);
      gl.uniform2f(uRotation, 0.35 + idleY + current.x * 0.7, -0.15 + idleX + current.y * 0.45);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const loop = (now: number): void => {
      draw(now);
      if (visible && !reduced) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
      }
    };

    const onPointer = (event: PointerEvent): void => {
      if (!this.interactive()) return;
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const observer = new IntersectionObserver(([entry]): void => {
      visible = entry?.isIntersecting ?? false;
      if (visible && frame === 0 && !reduced) {
        frame = requestAnimationFrame(loop);
      }
    });
    observer.observe(canvas);

    const resizeObserver = new ResizeObserver((): void => draw(performance.now()));
    resizeObserver.observe(canvas);

    window.addEventListener('pointermove', onPointer, { passive: true });
    draw(performance.now());
    if (!reduced) {
      frame = requestAnimationFrame(loop);
    }

    this.destroyRef.onDestroy((): void => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointer);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    });
  }
}
