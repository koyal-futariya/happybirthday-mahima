// app/utils/confetti.ts
// @ts-nocheck  // because this is DOM-heavy legacy code

let onlyOnKonami = false;

export function startConfetti() {
  // avoid running on server
  if (typeof window === "undefined") return;

  // if already running, don't duplicate
  const existing = document.getElementById("confetti-container");
  if (existing) return;

  const $window = (window as any).$ || (window as any).jQuery || { width: () => window.innerWidth, height: () => window.innerHeight };
  const random = Math.random;
  const cos = Math.cos;
  const sin = Math.sin;
  const PI = Math.PI;
  const PI2 = PI * 2;

  let timer: any = undefined;
  let frame: any = undefined;
  const confetti: any[] = [];

  const runFor = 2000;
  let isRunning = true;
  setTimeout(() => {
    isRunning = false;
  }, runFor);

  const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
  let pointer = 0;

  const particles = 150;
  const spread = 20;
  const sizeMin = 5;
  const sizeMax = 12 - sizeMin;
  const eccentricity = 10;
  const deviation = 100;
  const dxThetaMin = -0.1;
  const dxThetaMax = -dxThetaMin - dxThetaMin;
  const dyMin = 0.13;
  const dyMax = 0.18;
  const dThetaMin = 0.4;
  const dThetaMax = 0.7 - dThetaMin;

  const colorThemes = [
    () => color((200 * random()) | 0, (200 * random()) | 0, (200 * random()) | 0),
    () => {
      const black = (200 * random()) | 0;
      return color(200, black, black);
    },
    () => {
      const black = (200 * random()) | 0;
      return color(black, 200, black);
    },
    () => {
      const black = (200 * random()) | 0;
      return color(black, black, 200);
    },
    () => color(200, 100, (200 * random()) | 0),
    () => color((200 * random()) | 0, 200, 200),
    () => {
      const black = (256 * random()) | 0;
      return color(black, black, black);
    },
    () => colorThemes[random() < 0.5 ? 1 : 2](),
    () => colorThemes[random() < 0.5 ? 3 : 5](),
    () => colorThemes[random() < 0.5 ? 2 : 4](),
  ];

  function color(r: number, g: number, b: number) {
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function interpolation(a: number, b: number, t: number) {
    return ((1 - cos(PI * t)) / 2) * (b - a) + a;
  }

  const radius = 1 / eccentricity;
  const radius2 = radius + radius;

  function createPoisson() {
    const domain = [radius, 1 - radius];
    let measure = 1 - radius2;
    const spline = [0, 1];
    while (measure) {
      const dart = measure * random();
      let i: number,
        l: number,
        interval: number,
        a: number,
        b: number,
        c: number,
        d: number;

      for (i = 0, l = domain.length, measure = 0; i < l; i += 2) {
        a = domain[i];
        b = domain[i + 1];
        interval = b - a;
        if (dart < measure + interval) {
          spline.push(dart + a - measure);
          break;
        }
        measure += interval;
      }
      c = spline[spline.length - 1] - radius;
      d = spline[spline.length - 1] + radius;

      for (i = domain.length - 1; i > 0; i -= 2) {
        l = i - 1;
        a = domain[l];
        b = domain[i];
        if (a >= c && a < d) {
          if (b > d) domain[l] = d;
          else domain.splice(l, 2);
        } else if (a < c && b > c) {
          if (b <= d) domain[i] = c;
          else domain.splice(i, 0, c, d);
        }
      }

      for (i = 0, l = domain.length, measure = 0; i < l; i += 2)
        measure += domain[i + 1] - domain[i];
    }

    return spline.sort();
  }

  const container = document.createElement("div");
  container.id = "confetti-container";
  container.style.position = "fixed";
  container.style.top = "0";
  container.style.left = "0";
  container.style.width = "100%";
  container.style.height = "0";
  container.style.overflow = "visible";
  container.style.zIndex = "9999";

  function Confetto(theme: () => string) {
    this.frame = 0;
    this.outer = document.createElement("div");
    this.inner = document.createElement("div");
    this.outer.appendChild(this.inner);

    const outerStyle = this.outer.style;
    const innerStyle = this.inner.style;
    outerStyle.position = "absolute";
    outerStyle.width = sizeMin + sizeMax * random() + "px";
    outerStyle.height = sizeMin + sizeMax * random() + "px";
    innerStyle.width = "100%";
    innerStyle.height = "100%";
    innerStyle.backgroundColor = theme();

    outerStyle.perspective = "50px";
    outerStyle.transform = "rotate(" + 360 * random() + "deg)";
    this.axis = "rotate3D(" + cos(360 * random()) + "," + cos(360 * random()) + ",0,";
    this.theta = 360 * random();
    this.dTheta = dThetaMin + dThetaMax * random();
    innerStyle.transform = this.axis + this.theta + "deg)";

    this.x = $window.width() * random();
    this.y = -deviation;
    this.dx = sin(dxThetaMin + dxThetaMax * random());
    this.dy = dyMin + dyMax * random();
    outerStyle.left = this.x + "px";
    outerStyle.top = this.y + "px";

    this.splineX = createPoisson();
    this.splineY = [];
    for (let i = 1, l = this.splineX.length - 1; i < l; ++i)
      this.splineY[i] = deviation * random();
    this.splineY[0] = this.splineY[this.splineX.length - 1] =
      deviation * random();

    this.update = (height: number, delta: number) => {
      this.frame += delta;
      this.x += this.dx * delta;
      this.y += this.dy * delta;
      this.theta += this.dTheta * delta;

      const phiBase = (this.frame % 7777) / 7777;
      let i = 0,
        j = 1;
      while (phiBase >= this.splineX[j]) i = j++;
      const rho = interpolation(
        this.splineY[i],
        this.splineY[j],
        (phiBase - this.splineX[i]) /
          (this.splineX[j] - this.splineX[i])
      );
      const phi = phiBase * PI2;

      outerStyle.left = this.x + rho * cos(phi) + "px";
      outerStyle.top = this.y + rho * sin(phi) + "px";
      innerStyle.transform = this.axis + this.theta + "deg)";
      return this.y > height + deviation;
    };
  }

  function poof() {
    if (!frame) {
      document.body.appendChild(container);

      const theme =
        colorThemes[onlyOnKonami ? ((colorThemes.length * random()) | 0) : 0];
      let count = 0;

      (function addConfetto() {
        if (onlyOnKonami && ++count > particles) return (timer = undefined);
        if (isRunning) {
          const confetto: any = new (Confetto as any)(theme);
          confetti.push(confetto);
          container.appendChild(confetto.outer);
          timer = setTimeout(addConfetto, spread * random());
        }
      })();

      let prev: number | undefined = undefined;
      requestAnimationFrame(function loop(timestamp) {
        const delta = prev ? timestamp - prev : 0;
        prev = timestamp;
        const height = $window.height();

        for (let i = confetti.length - 1; i >= 0; --i) {
          if (confetti[i].update(height, delta)) {
            container.removeChild(confetti[i].outer);
            confetti.splice(i, 1);
          }
        }

        if (timer || confetti.length)
          return (frame = requestAnimationFrame(loop));

        // cleanup
        if (container.parentNode) container.parentNode.removeChild(container);
        frame = undefined;
      });
    }
  }

  window.addEventListener("keydown", (event) => {
    const code = (event as KeyboardEvent).which || (event as KeyboardEvent).keyCode;
    pointer = konami[pointer] === code ? pointer + 1 : +(code === konami[0]);
    if (pointer === konami.length) {
      pointer = 0;
      poof();
    }
  });

  if (!onlyOnKonami) poof();
}
