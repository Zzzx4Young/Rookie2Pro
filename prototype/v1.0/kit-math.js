// Legacy rows store only the all-owned flag.
// Implements Bundle Option A (方案 A): preserve owned reuse r, auto-cover to-buy (q - r) with matching included items.
const KitMath = (() => {
  const BUDGET_DISCLAIMER = '预算为估算价，具体以实际购买价格为准';
  const reuse = (row) => Math.max(0, Math.min(Number(row.qty) || 1, row.ownedQty ?? (row.owned ? (Number(row.qty) || 1) : 0)));

  function set(row, count) {
    const qty = Math.max(1, Number(row.qty) || 1);
    row.ownedQty = Math.max(0, Math.min(qty, Number(count) || 0));
    row.owned = row.ownedQty === qty;
  }

  function resize(row, qty) {
    const count = reuse(row);
    row.qty = Math.max(1, Number(qty) || 1);
    set(row, count);
  }

  // Stage changes until the user confirms which units still apply to this spec.
  function combine(target, incoming, label, changingSpec = false, defaultNext) {
    const qty = (target?.qty || 0) + incoming.qty;
    const retained = target ? reuse(target) : 0;
    const count = retained + reuse(incoming);
    let next = typeof defaultNext === 'number'
      ? Math.max(0, Math.min(qty, defaultNext))
      : (changingSpec ? retained : count);
    if ((changingSpec && reuse(incoming)) || (target && count && count < qty)) {
      const choices = Array.from({ length: qty + 1 }, (_, n) => `沿用 ${n} → 需购 ${qty - n}`).join('，');
      for (;;) {
        const answer = window.prompt(`${label} · ${choices}。需求 ${qty} 件，原有 ${count} 件。请确认目标规格沿用数量（0–${qty} 的整数），其余需购。取消保留原方案。`, String(next));
        if (answer === null) return false;
        const trimmed = answer.trim();
        if (/^\d+$/.test(trimmed) && Number(trimmed) <= qty) {
          next = Number(trimmed);
          break;
        }
      }
    }
    const row = target || incoming;
    row.qty = qty;
    set(row, next);
    return true;
  }

  function replace(items, idx, spec, label) {
    const row = items[idx];
    const target = items.find((other) => other !== row && !other.pendingSpec && Object.keys(spec).every((k) => other[k] === spec[k]));
    if (!combine(target, row, label, true)) return false;
    if (target) items.splice(idx, 1);
    else Object.assign(row, spec);
    return true;
  }

  // Option A (方案 A): d = min(availIncluded, q - r); Q = q - d; R = r; toBuy = q - r - d
  function allocateOptionA(row, availIncluded = 0) {
    const q = Math.max(1, Number(row.qty) || 1);
    const r = reuse(row);
    const needBeforeBundle = Math.max(0, q - r);
    const d = Math.min(Math.max(0, Number(availIncluded) || 0), needBeforeBundle);
    const Q = q - d;
    const R = r;
    const toBuy = Math.max(0, Q - R);
    return { q, r, d, Q, R, toBuy };
  }

  // Backward-compatible helper: billable = Q = q - d, so toBuy = Q - r = q - d - r >= 0
  function buy(row, billable) {
    const count = reuse(row);
    return Math.max(0, billable - count);
  }

  function control(row, idx, billable, dedupedQty = 0) {
    const count = reuse(row);
    const q = Math.max(1, Number(row.qty) || 1);
    const toBuy = Math.max(0, billable - count);
    const extraHint = dedupedQty > 0
      ? `（套装自动覆盖需购 ${dedupedQty} 件 · 仍需另购 ${toBuy} 件）`
      : '';
    return `<label>沿用 <select data-reuse="${idx}" aria-label="沿用件数">${Array.from({ length: q + 1 }, (_, n) =>
      `<option value="${n}" ${n === count ? 'selected' : ''}>${n}</option>`).join('')}</select> 件 · 需购 ${toBuy} 件${extraHint}</label>`;
  }

  function meter(limit, spend, missing) {
    const diff = limit == null ? 0 : limit - spend;
    const pct = limit == null ? 0 : limit ? Math.min(100, Math.round(spend / limit * 100)) : spend ? 100 : 0;
    const barClass = missing ? 'is-warn' : limit != null && diff < 0 ? 'is-over' : '';
    const amount = Math.abs(diff).toLocaleString();
    const budgetStatus = missing ? `含 ${missing} 项待选/待补价，仅报已知小计，暂不判定是否超预算`
      : limit == null ? '未设预算上限'
      : diff < 0 ? `超出预算 ¥${amount}`
      : diff === 0 ? '符合预算 · 恰好用完 · 剩余 ¥0'
      : `符合预算 · 预计剩余 ¥${amount}`;
    return { pct, barClass, budgetStatus, disclaimer: BUDGET_DISCLAIMER };
  }

  return { BUDGET_DISCLAIMER, buy, reuse, set, resize, combine, replace, allocateOptionA, control, meter };
})();
