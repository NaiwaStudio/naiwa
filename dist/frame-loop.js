// 分层主循环 + 自动画质档（对照 Folio 的 Quality / 分层帧思路手写，纯逻辑、可单测）
// 每帧固定四层：input（读输入）→ update（逻辑/物理）→ render（绘制）→ monitor（HUD/存档/统计）
// 画质档只影响渲染分辨率上限与粒子抽样步长，不改变玩法判定、碰撞、弹速和存档。

export const QUALITY_TIERS = Object.freeze({
  high: Object.freeze({ key: 'high', label: '高画质', maxScale: 2, particleStride: 1 }),
  balanced: Object.freeze({ key: 'balanced', label: '均衡', maxScale: 1.5, particleStride: 1 }),
  lite: Object.freeze({ key: 'lite', label: '省电', maxScale: 1, particleStride: 2 })
});

export const QUALITY_KEYS = Object.freeze(['high', 'balanced', 'lite']);

// 首次启动时的初始档位：弱设备/省流量直接省电档，触屏或窄屏均衡档，桌面默认高画质。
export function pickInitialQuality(env = {}) {
  const cores = Number(env.cores) || 0;
  const memory = Number(env.memory) || 0;
  const width = Number(env.width) || 0;
  if (env.saveData || (cores > 0 && cores <= 2) || (memory > 0 && memory <= 2)) return 'lite';
  if (env.coarsePointer || (width > 0 && width <= 780)) return 'balanced';
  return 'high';
}

// 每帧固定调用一次 tick(now)。perf 默认 performance.now；测试可注入确定性计数器。
export function createFrameLoop({
  input = () => {},
  update = () => {},
  render = () => {},
  monitor = () => {},
  perf = () => performance.now(),
  initialQuality = 'high',
  autoQuality = true,
  onQualityChange = null
} = {}) {
  let currentKey = QUALITY_TIERS[initialQuality] ? initialQuality : 'high';
  let auto = !!autoQuality;
  let last = null;
  let fps = 60;
  let frame = 0;
  let slowElapsed = 0;
  let fastElapsed = 0;
  const stageMs = { input: 0, update: 0, render: 0, monitor: 0 };
  let lastStats = null;

  function notifyQuality() {
    if (typeof onQualityChange === 'function') onQualityChange(QUALITY_TIERS[currentKey]);
  }

  // key='auto' 恢复自动升降档；指定档位则锁定手动档。
  function setQuality(key) {
    if (key === 'auto') {
      auto = true;
      slowElapsed = 0;
      fastElapsed = 0;
      return QUALITY_TIERS[currentKey];
    }
    if (!QUALITY_TIERS[key]) return null;
    auto = false;
    if (key !== currentKey) {
      currentKey = key;
      slowElapsed = 0;
      fastElapsed = 0;
      notifyQuality();
    }
    return QUALITY_TIERS[currentKey];
  }

  // 恢复/继续游戏时清掉上一帧时间戳，避免暂停很久后 dt 被截到 0.04 的跳变。
  function resetClock() {
    last = null;
    slowElapsed = 0;
    fastElapsed = 0;
  }

  function tick(now) {
    let delta = null;
    let dt = 1 / 60;
    if (last !== null) {
      delta = Math.max(0, now - last);
      if (delta > 0) {
        fps += (Math.min(240, 1000 / delta) - fps) * 0.08;
        dt = Math.max(0, Math.min(delta / 1000 || 0.016, 0.04));
      }
    }
    last = now;
    frame++;

    const ctx = { now, frame, fps, quality: QUALITY_TIERS[currentKey] };

    let t = perf();
    input(dt, ctx);
    stageMs.input = Math.max(0, perf() - t);

    t = perf();
    update(dt, ctx);
    stageMs.update = Math.max(0, perf() - t);

    t = perf();
    render(dt, ctx);
    stageMs.render = Math.max(0, perf() - t);

    // 自动升降档带滞回：连续 2 秒低于 45 FPS 降一档；连续 5 秒高于 56 FPS 升一档。
    if (auto && frame > 5) {
      if (fps < 45) {
        slowElapsed += dt;
        fastElapsed = 0;
        if (slowElapsed >= 2 && currentKey !== 'lite') {
          currentKey = currentKey === 'high' ? 'balanced' : 'lite';
          slowElapsed = 0;
          fastElapsed = 0;
          ctx.quality = QUALITY_TIERS[currentKey];
          notifyQuality();
        }
      } else if (fps > 56) {
        fastElapsed += dt;
        slowElapsed = 0;
        if (fastElapsed >= 5 && currentKey !== 'high') {
          currentKey = currentKey === 'lite' ? 'balanced' : 'high';
          fastElapsed = 0;
          slowElapsed = 0;
          ctx.quality = QUALITY_TIERS[currentKey];
          notifyQuality();
        }
      } else {
        slowElapsed = 0;
        fastElapsed = 0;
      }
    }

    const stats = {
      fps,
      dt,
      frame,
      deltaMs: delta,
      quality: QUALITY_TIERS[currentKey],
      autoQuality: auto,
      stageMs: { ...stageMs }
    };

    t = perf();
    monitor(stats);
    stageMs.monitor = Math.max(0, perf() - t);
    stats.stageMs.monitor = stageMs.monitor;
    lastStats = stats;
    return stats;
  }

  return {
    tick,
    resetClock,
    setQuality,
    get quality() { return QUALITY_TIERS[currentKey]; },
    get qualityKey() { return currentKey; },
    get autoQuality() { return auto; },
    get stats() {
      return lastStats || {
        fps,
        dt: 0,
        frame,
        deltaMs: null,
        quality: QUALITY_TIERS[currentKey],
        autoQuality: auto,
        stageMs: { ...stageMs }
      };
    }
  };
}

// 屏幕右上角性能面板（F3 开关）：帧率、画质档与四层耗时。
export function drawPerfHud(ctx, stats) {
  if (!ctx || !stats) return;
  const q = stats.quality || QUALITY_TIERS.high;
  const ms = (v) => (Number.isFinite(v) ? v.toFixed(1) : '0.0');
  const lines = [
    `FPS ${Math.round(stats.fps || 0)} · ${q.label || '高画质'}${stats.autoQuality ? ' · 自动' : ' · 手动'}`,
    `输入 ${ms(stats.stageMs?.input)} · 逻辑 ${ms(stats.stageMs?.update)} · 渲染 ${ms(stats.stageMs?.render)} · 监控 ${ms(stats.stageMs?.monitor)} ms`
  ];
  ctx.save();
  ctx.fillStyle = '#0c1413c4';
  ctx.fillRect(560, 56, 344, 18 * lines.length + 12);
  ctx.fillStyle = '#d9f2c4';
  ctx.font = 'bold 13px ui-monospace,monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  lines.forEach((t, i) => ctx.fillText(t, 570, 76 + i * 18));
  ctx.restore();
}
