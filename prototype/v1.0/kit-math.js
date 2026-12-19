// Legacy rows store only the all-owned flag.
const KitMath = (() => {
  const reuse = row => row.ownedQty ?? (row.owned ? row.qty : 0);

  function set(row, count) {
    row.ownedQty = Math.min(row.qty, count);
    row.owned = row.ownedQty === row.qty;
  }

  function resize(row, qty) {
    const count = reuse(row);
    row.qty = qty;
    set(row, count);
  }

  // Stage changes until the user confirms which units still apply to this spec.
  function combine(target, incoming, label, changingSpec = false) {
    const qty = (target?.qty || 0) + incoming.qty;
    const retained = target ? reuse(target) : 0;
    const count = retained + reuse(incoming);
    let next = changingSpec ? retained : count;
    if ((changingSpec && reuse(incoming)) || (target && count && count < qty)) {
      const choices = Array.from({ length: qty + 1 }, (_, n) => `沿用 ${n} → 需购 ${qty - n}`).join('，');
      for (;;) {
        const answer = window.prompt(`${label} · ${choices}。需求 ${qty} 件，原有 ${count} 件。请确认目标规格沿用数量（0–${qty} 的整数），其余需购。取消保留原方案。`, String(next));
        if (answer === null) return false;
        if (/^\d+$/.test(answer.trim()) && Number(answer) <= qty) {
          next = Number(answer);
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
    const target = items.find(other => other !== row && Object.keys(spec).every(k => other[k] === spec[k]));
    if (!combine(target, row, label, true)) return false;
    if (target) items.splice(idx, 1);
    else Object.assign(row, spec);
    return true;
  }

  function buy(row, billable) {
    const count = reuse(row);
    if (billable && billable < row.qty && count && count < row.qty) return null;
    return Math.max(0, billable - count);
  }

  function control(row, idx, billable) {
    const count = reuse(row);

    return `<label>沿用 <select data-reuse="${idx}" aria-label="沿用件数">${Array.from({length: row.qty + 1}, (_, n) =>
      `<option ${n === count ? 'selected' : ''}>${n}</option>`).join('')}</select> 件 · 需购 ${row.qty - count} 件${billable < row.qty ? `（另计需购 ${buy(row, billable) ?? "待确认"}）` : ""}</label>`;
  }

  function meter(limit, spend, missing) {
    const diff = limit - spend;
    const pct = limit == null ? 0 : limit ? Math.min(100, Math.round(spend / limit * 100)) : spend ? 100 : 0;
    const barClass = missing ? 'is-warn' : limit != null && diff < 0 ? 'is-over' : '';
    const amount = Math.abs(diff).toLocaleString();
    const budgetStatus = missing ? `含 ${missing} 项待补价，暂不判定是否超预算`
      : limit == null ? '未设预算上限'
      : diff < 0 ? `超出预算 ¥${amount}`
      : diff === 0 ? '符合预算 · 恰好用完 · 剩余 ¥0'
      : `符合预算 · 预计剩余 ¥${amount}`;
    return { pct, barClass, budgetStatus };
  }

  return { buy, reuse, set, resize, combine, replace, control, meter };
})();
