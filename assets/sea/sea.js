/* The point-cloud manta in the band at the top of every page.
   Plain WebGL, no libraries. Loaded synchronously right after the canvas so the
   first frame of a new page already shows the manta where the last page left it:
   its pose depends only on the clock. */
(function () {
  var root = document.documentElement
  try { if (localStorage.getItem('theme') === 'dark') root.setAttribute('data-theme', 'dark') } catch (e) {}

  var canvas = document.getElementById('sea')
  var gl = canvas && canvas.getContext('webgl', { alpha: true, antialias: false })
  if (!gl) return
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ---------- the manta as a cloud of points ---------- */
  var S = 5.6, V = 0.2
  function thick(x, z) {
    var u = Math.abs(x) / S
    if (u >= 1) return 0
    var lead = -3 * Math.pow(1 - u, 0.62) + 1.9 * u * u
    var trail = 2.3 * Math.pow(1 - u, 1.25) + 1.9 * u * u + 0.12
    if (z < lead || z > trail) return 0
    var r = (z - (lead + trail) / 2) / ((trail - lead) / 2)
    return (0.62 * Math.pow(1 - u, 1.3) + 0.1) * Math.sqrt(Math.max(0, 1 - r * r)) + 0.04
  }
  function solid(i, j, k) {
    var x = i * V, y = j * V, z = k * V, t = thick(x, z), ax = Math.abs(x)
    if (t > 0 && Math.abs(y) <= t) return true
    if (z < -2.3 && z > -4.3 && Math.abs(ax - (1 + (z + 2.3) * 0.16)) < 0.2 && Math.abs(y + 0.1) < 0.3) return true
    return z > 1.9 && z < 7.6 && ax < 0.13 && Math.abs(y) < 0.13
  }
  /* seeded, so every page scatters the points in the same way */
  var seed = 7
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  var pts = []
  for (var i = -30; i <= 30; i++) for (var k = -25; k <= 40; k++) for (var j = -5; j <= 5; j++) {
    if (!solid(i, j, k)) continue
    if (solid(i + 1, j, k) && solid(i - 1, j, k) && solid(i, j + 1, k) && solid(i, j - 1, k) && solid(i, j, k + 1) && solid(i, j, k - 1)) continue
    for (var n = 0; n < 2; n++) pts.push(i * V + (rnd() - 0.5) * 0.18, j * V, k * V + (rnd() - 0.5) * 0.18)
  }

  /* ---------- shaders ---------- */
  var VS = 'precision highp float;attribute vec3 p;uniform mat4 uV,uW;uniform float uT,uIn,uP;uniform vec2 uM;varying float vA;' +
    'void main(){vec3 q=p;float u=abs(q.x),w=smoothstep(.4,5.6,u);' +
    'q.y+=2.*w*w*sin(uT*1.25-u*.62+q.z*.16)+.12*sin(uT*1.25-1.2);' +
    'q.x*=1.-.05*w*(1.-cos(uT*1.25-u*.62+q.z*.16));' +
    'float t=max(0.,q.z-1.9);q.x+=sin(uT*.75-t*.55)*t*.07;' +
    'vec4 m=uW*vec4(q,1.);float r=fract(sin(dot(p.xz,vec2(12.9,78.2)))*43758.5),s=fract(r*57.3);' +
    'vec2 d=m.xz-uM;float k=exp(-dot(d,d)*.12);m.xz+=normalize(d+.001)*k*(1.5+r*2.);m.y+=k*s*3.;' +
    'm.xyz+=(vec3(r,s,fract(s*31.))-.5)*22.*pow(1.-uIn,3.);' +
    'gl_Position=uV*m;gl_PointSize=uP*(56.+34.*r)/gl_Position.w;vA=.5+.5*s;}'
  var FS = 'precision mediump float;varying float vA;uniform vec3 uC;void main(){float d=length(gl_PointCoord-.5);' +
    'float a=smoothstep(.5,.36,d)*vA;gl_FragColor=vec4(uC*a,a);}'
  function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s) }
  var prog = gl.createProgram(), U = {}
  function setup() {
    prog = gl.createProgram()
    shader(gl.VERTEX_SHADER, VS); shader(gl.FRAGMENT_SHADER, FS)
    gl.linkProgram(prog); gl.useProgram(prog)
    ;['uV', 'uW', 'uT', 'uIn', 'uP', 'uM', 'uC'].forEach(function (u) { U[u] = gl.getUniformLocation(prog, u) })
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW)
    var a = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  }

  /* ---------- camera: fixed, looking down at the water ---------- */
  var EYE = [0, 23, 13], AT = [0, 0, 3.6], F = 1 / Math.tan(34 * Math.PI / 360)
  var fy = AT[1] - EYE[1], fz = AT[2] - EYE[2], fl = Math.hypot(fy, fz); fy /= fl; fz /= fl
  var uy = -fz, uz = fy /* up; right is +x */
  var aspect = 1
  function viewProj() {
    var near = 0.1, far = 200, a = (far + near) / (near - far), b = 2 * far * near / (near - far)
    var ty = -(uy * EYE[1] + uz * EYE[2]), tz = fy * EYE[1] + fz * EYE[2]
    return new Float32Array([
      F / aspect, 0, 0, 0,
      0, F * uy, -fy * a, fy,
      0, F * uz, -fz * a, fz,
      0, F * ty, tz * a + b, -tz])
  }
  function resize() {
    var dpr = Math.min(devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); aspect = w / h
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniformMatrix4fv(U.uV, false, viewProj()); gl.uniform1f(U.uP, dpr * h / 760)
  }
  function color() { var d = root.getAttribute('data-theme') === 'dark'; gl.uniform3fv(U.uC, d ? [0.72, 0.84, 0.93] : [0.09, 0.2, 0.36]) }

  /* ---------- pointer: points part around it ---------- */
  var mx = 99, mz = 99, tx = 99, tz2 = 99
  addEventListener('pointermove', function (e) {
    var b = canvas.getBoundingClientRect()
    if (e.clientY > b.bottom) { tx = tz2 = 99; return }
    var nx = ((e.clientX - b.left) / b.width * 2 - 1) * aspect / F, ny = (1 - (e.clientY - b.top) / b.height * 2) / F
    var dy = fy + uy * ny, dz = fz + uz * ny, s = -EYE[1] / dy
    if (s > 0) { if (tx === 99) { mx = nx * s; mz = EYE[2] + dz * s } tx = nx * s; tz2 = EYE[2] + dz * s }
  }, { passive: true })
  document.documentElement.addEventListener('pointerleave', function () { tx = tz2 = 99 })

  /* ---------- draw ---------- */
  var seen = still
  try { seen = seen || sessionStorage.getItem('sea') === '1'; sessionStorage.setItem('sea', '1') } catch (e) {}
  var born = performance.now()
  function draw() {
    var t = (Date.now() / 1000) % 7200
    mx += (tx - mx) * 0.12; mz += (tz2 - mz) * 0.12
    var narrow = aspect < 1.1, sc = narrow ? 0.62 : 1.02
    var px = (narrow ? 0.9 : Math.min(8, 2.5 * aspect)) + Math.sin(t * 0.22) * (narrow ? 0.5 : 1.4), pz = (narrow ? -1.2 : -0.7) + Math.sin(t * 0.31) * 0.6
    var ry = -1.05 + Math.sin(t * 0.18) * 0.16, c = Math.cos(ry) * sc, s = Math.sin(ry) * sc
    gl.uniformMatrix4fv(U.uW, false, new Float32Array([c, 0, -s, 0, 0, sc, 0, 0, s, 0, c, 0, px, 0, pz, 1]))
    gl.uniform1f(U.uT, t); gl.uniform2f(U.uM, mx, mz)
    gl.uniform1f(U.uIn, seen ? 1 : Math.min(1, (performance.now() - born) / 1600))
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, pts.length / 3)
  }
  var raf = 0
  function loop() { raf = requestAnimationFrame(loop); draw() }
  function go(on) { cancelAnimationFrame(raf); raf = 0; if (on && !still) loop(); else if (on) draw() }

  setup(); resize(); color(); draw()
  addEventListener('resize', function () { resize(); if (still) draw() })
  new MutationObserver(function () { color(); if (still) draw() }).observe(root, { attributes: true, attributeFilter: ['data-theme'] })
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { go(e[e.length - 1].isIntersecting) }).observe(canvas)
  else go(true)
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); go(false) })
  canvas.addEventListener('webglcontextrestored', function () { setup(); resize(); color(); go(true) })
})()
