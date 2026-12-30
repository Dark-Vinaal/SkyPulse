import React, { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import "./LogoLoop.css";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 4000;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const smootherstep = (t) => t * t * t * (t * (t * 6 - 15) + 10);

const fadeMask = (size) => {
  const span = clamp(size, 0, 0.5) * 100;
  if (span <= 0) return undefined;
  const stops = [];
  for (let i = 0; i <= 12; i++) {
    stops.push(
      `rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((span * i) / 12).toFixed(3)}%`
    );
  }
  for (let i = 12; i >= 0; i--) {
    stops.push(
      `rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (span * i) / 12).toFixed(3)}%`
    );
  }
  return `linear-gradient(to right, ${stops.join(", ")})`;
};

const createEngine = (root, track, config, setLayout) => {
  const query =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  const st = {
    offset: 0,
    velocity: 0,
    period: 0,
    length: 0,
    items: [],
    layout: { copies: 3, primary: 1 },
    hovered: false,
    focused: false,
    drag: null,
    glide: false,
    suppressUntil: 0,
    visible: typeof IntersectionObserver === "undefined",
    raf: 0,
    last: 0,
    reduced: !!query?.matches,
    destroyed: false,
  };

  const collect = () => {
    const items = [];
    Array.from(track.children).forEach((list, copy) => {
      Array.from(list.children).forEach((el, index) => {
        items.push({ el, copy, index });
      });
    });
    st.items = items;
  };

  const measure = () => {
    const lists = track.children;
    if (!lists.length || !st.items.length) {
      st.period = 0;
      return;
    }
    track.style.transform = "none";
    const rootRect = root.getBoundingClientRect();
    const k = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1;
    const a = lists[0].getBoundingClientRect();
    const b = lists[1] ? lists[1].getBoundingClientRect() : null;
    st.period = (b ? b.left - a.left : a.width) / k;
    const cs = getComputedStyle(root);
    st.length =
      root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (st.period <= 0) return;

    const copies = Math.max(3, Math.ceil(st.length / st.period) + 2);
    const primary = 1;
    if (copies !== st.layout.copies || primary !== st.layout.primary) {
      st.layout = { copies, primary };
      setLayout(st.layout);
    }
  };

  const render = () => {
    const T = -st.offset;
    track.style.transform = `translate3d(${T.toFixed(2)}px, 0px, 0px)`;
  };

  const frame = (now) => {
    st.raf = 0;
    if (st.destroyed || st.period <= 0) return;
    const cfg = config.current;
    const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
    st.last = now;
    const P = st.period;
    let busy = false;

    const paused = st.focused || (st.hovered && cfg.hoverValue !== undefined);
    const pausedSpeed = st.focused ? 0 : cfg.hoverValue ?? 0;
    const target = st.reduced
      ? 0
      : paused
      ? pausedSpeed * cfg.dirSign
      : cfg.speed * cfg.dirSign;

    if (st.drag?.active) {
      busy = true;
    } else {
      const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
      st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
      if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
      if (Math.abs(st.velocity - target) < 0.01) st.velocity = target;
      st.offset += st.velocity * dt;
      if (st.velocity !== 0 || target !== 0) busy = true;
    }

    if (!st.focused && !st.drag?.active) {
      st.offset = ((st.offset % P) + P) % P;
    }

    render();
    if (busy && st.visible && !st.destroyed) {
      st.raf = requestAnimationFrame(frame);
    }
  };

  const wake = () => {
    if (st.raf || st.destroyed || !st.visible) return;
    st.last = 0;
    st.raf = requestAnimationFrame(frame);
  };

  const localX = (e) => {
    const r = root.getBoundingClientRect();
    const k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
    return (e.clientX - r.left) / k;
  };

  const onEnter = () => {
    st.hovered = true;
    wake();
  };

  const onLeave = () => {
    st.hovered = false;
    wake();
  };

  const onDown = (e) => {
    if (!config.current.draggable || (e.pointerType === "mouse" && e.button !== 0)) {
      return;
    }
    const x = localX(e);
    st.drag = {
      id: e.pointerId,
      x,
      y: e.clientY,
      active: false,
      samples: [],
      anchor: 0,
      offset: 0,
    };
  };

  const onMove = (e) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    const x = localX(e);
    const along = x - d.x;
    const across = e.clientY - d.y;
    if (!d.active) {
      if (Math.abs(along) < DRAG_THRESHOLD) return wake();
      if (Math.abs(across) > Math.abs(along)) {
        st.drag = null;
        return wake();
      }
      d.active = true;
      d.anchor = along;
      d.offset = st.offset;
      st.glide = false;
      st.velocity = 0;
      try {
        root.setPointerCapture(e.pointerId);
      } catch {}
      root.setAttribute("data-dragging", "");
    }
    const next = d.offset - (along - d.anchor);
    const P = st.period || 1;
    st.offset = ((next % P) + P) % P;
    d.offset += st.offset - next;
    const now = performance.now();
    d.samples.push([now, along]);
    while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
    wake();
  };

  const endDrag = (e, cancelled) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    st.drag = null;
    if (!d.active) return;
    root.removeAttribute("data-dragging");
    try {
      root.releasePointerCapture(e.pointerId);
    } catch {}
    const now = performance.now();
    st.suppressUntil = now + 400;
    let v = 0;
    const s = d.samples;
    if (!cancelled && s.length > 1) {
      const [t0, a0] = s[0];
      const [t1, a1] = s[s.length - 1];
      if (t1 > t0 && now - t1 < 80) {
        v = clamp((-(a1 - a0) / (t1 - t0)) * 1000, -MAX_FLING, MAX_FLING);
      }
    }
    st.velocity = v;
    st.glide = Math.abs(v) > 30;
    wake();
  };

  const onUp = (e) => endDrag(e, false);
  const onCancel = (e) => endDrag(e, true);

  const onClick = (e) => {
    if (performance.now() < st.suppressUntil) {
      e.preventDefault();
      e.stopPropagation();
      st.suppressUntil = 0;
    }
  };

  const onFocusIn = () => {
    st.focused = true;
    wake();
  };

  const onFocusOut = (e) => {
    if (root.contains(e.relatedTarget)) return;
    st.focused = false;
    wake();
  };

  const onMotion = () => {
    st.reduced = !!query?.matches;
    wake();
  };

  root.addEventListener("pointerenter", onEnter);
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerup", onUp);
  root.addEventListener("pointercancel", onCancel);
  root.addEventListener("lostpointercapture", onCancel);
  root.addEventListener("click", onClick, true);
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("focusout", onFocusOut);
  query?.addEventListener?.("change", onMotion);

  let resizeObserver = null;
  const refresh = () => {
    collect();
    measure();
    st.last = 0;
    if (st.raf) cancelAnimationFrame(st.raf);
    st.raf = 0;
    if (st.period > 0) frame(performance.now());
  };

  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(() => {
      measure();
      render();
      wake();
    });
    resizeObserver.observe(root);
  } else {
    window.addEventListener("resize", refresh);
  }

  let intersection = null;
  if (typeof IntersectionObserver !== "undefined") {
    intersection = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        st.visible = entry.isIntersecting;
        if (st.visible) wake();
      },
      { threshold: 0.1 }
    );
    intersection.observe(root);
  }

  const onVisibility = () => {
    if (!document.hidden) wake();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const destroy = () => {
    st.destroyed = true;
    if (st.raf) cancelAnimationFrame(st.raf);
    root.removeEventListener("pointerenter", onEnter);
    root.removeEventListener("pointerleave", onLeave);
    root.removeEventListener("pointerdown", onDown);
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerup", onUp);
    root.removeEventListener("pointercancel", onCancel);
    root.removeEventListener("lostpointercapture", onCancel);
    root.removeEventListener("click", onClick, true);
    root.removeEventListener("focusin", onFocusIn);
    root.removeEventListener("focusout", onFocusOut);
    window.removeEventListener("resize", refresh);
    document.removeEventListener("visibilitychange", onVisibility);
    query?.removeEventListener?.("change", onMotion);
    resizeObserver?.disconnect();
    intersection?.disconnect();
  };

  return { refresh, wake, destroy };
};

const LogoLoop = memo(
  ({
    logos,
    speed = 55,
    direction = "left",
    gap = 10,
    pauseOnHover = true,
    hoverSpeed,
    fadeOut = true,
    fadeOutWidth = 0.08,
    draggable = true,
    renderItem,
    ariaLabel = "Quick cities",
    className = "",
    style,
  }) => {
    const rootRef = useRef(null);
    const trackRef = useRef(null);
    const engineRef = useRef(null);
    const [{ copies, primary }, setLayout] = useState({ copies: 3, primary: 1 });

    const config = useRef({});
    config.current = {
      speed,
      dirSign: direction !== "right" ? 1 : -1,
      hoverValue:
        hoverSpeed !== undefined
          ? hoverSpeed
          : pauseOnHover === false
          ? undefined
          : 0,
      draggable,
    };

    useIsomorphicLayoutEffect(() => {
      const engine = createEngine(
        rootRef.current,
        trackRef.current,
        config,
        setLayout
      );
      engineRef.current = engine;
      return () => {
        engine.destroy();
        engineRef.current = null;
      };
    }, []);

    useIsomorphicLayoutEffect(() => {
      engineRef.current?.refresh();
    }, [copies, primary, logos, gap]);

    useEffect(() => {
      engineRef.current?.wake();
    });

    const lists = useMemo(
      () =>
        Array.from({ length: copies }, (_, copyIndex) => {
          const isPrimary = copyIndex === primary;
          return (
            <ul
              className="logoloop-list"
              key={copyIndex}
              role="list"
              aria-hidden={isPrimary ? undefined : true}
            >
              {logos.map((item, itemIndex) => {
                const key = `${copyIndex}-${itemIndex}`;
                return (
                  <li className="logoloop-item" key={key} role="listitem">
                    <div className="logoloop-content">
                      {renderItem ? renderItem(item, key, isPrimary) : item.node}
                    </div>
                  </li>
                );
              })}
            </ul>
          );
        }),
      [copies, primary, logos, renderItem]
    );

    const mask = fadeOut ? fadeMask(fadeOutWidth) : undefined;

    return (
      <div
        ref={rootRef}
        className={`logoloop-root ${className}`.trim()}
        style={{
          width: "100%",
          "--logoloop-gap": `${gap}px`,
          ...(mask && { WebkitMaskImage: mask, maskImage: mask }),
          ...style,
        }}
        role="region"
        aria-label={ariaLabel}
        data-draggable={draggable ? "" : undefined}
      >
        <div className="logoloop-track" ref={trackRef}>
          {lists}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = "LogoLoop";

export default LogoLoop;
