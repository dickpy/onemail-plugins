(function () {
  'use strict'

  const root = document.getElementById('app')
  const DAY = 24 * 60 * 60 * 1000
  const KIND_ORDER = ['ask', 'reply', 'draft', 'summary', 'translate', 'rewrite']
  const KIND_COLORS = {
    ask: 'color-mix(in srgb, var(--mon-accent) 100%, transparent)',
    reply: 'color-mix(in srgb, var(--mon-accent) 68%, var(--mon-faint))',
    draft: 'color-mix(in srgb, var(--mon-accent) 50%, var(--mon-faint))',
    summary: 'color-mix(in srgb, var(--mon-accent) 78%, var(--mon-faint))',
    translate: 'color-mix(in srgb, var(--mon-accent) 40%, var(--mon-faint))',
    rewrite: 'color-mix(in srgb, var(--mon-accent) 86%, var(--mon-faint))'
  }
  const MODEL_COLORS = ['#4f6b7a', '#7c6a9e', '#567d6b', '#a8794a', '#8a5a5a', '#5c7a8a', '#7f7a54', '#6a7f8d']
  const MODEL_BRAND_COLORS = [
    [/deepseek/, '#4f5d95'],
    [/(?:^|[/_-])(gpt|o[134])(?:\b|[-_.])|openai|chatgpt/, '#3f7a6a'],
    [/claude|anthropic/, '#b46b4e'],
    [/gemini|gemma/, '#4a6fa5'],
    [/qwen|qwq/, '#6b5fa8'],
    [/kimi|moonshot/, '#4c7c58'],
    [/glm|zhipu/, '#4a6a9c'],
    [/doubao|seed/, '#4b7a9b'],
    [/minimax/, '#a65a6a'],
    [/hunyuan|(?:^|[/_-])hy[0-9]|workbuddy/, '#3f7f8c'],
    [/qoder/, '#6d5a94'],
    [/grok/, '#374151'],
    [/mistral|mixtral|codestral/, '#b0764a']
  ]
  const LOGO_FILES = {
    deepseek: 'deepseek.svg', qwen: 'qwen.svg', openai: 'openai.svg', anthropic: 'claude.svg',
    claude: 'claude.svg', gemini: 'gemini.svg', zai: 'zhipu.svg', bigmodel: 'zhipu.svg',
    kimi: 'kimi.svg', minimax: 'minimax.svg', siliconflow: 'siliconflow.svg', openrouter: 'openrouter.svg',
    ollama: 'ollama.svg', doubao: 'doubao.svg', hunyuan: 'hunyuan.svg', wenxin: 'wenxin.svg',
    spark: 'spark.svg', stepfun: 'stepfun.svg', baichuan: 'baichuan.svg', yi: 'yi.svg',
    groq: 'groq.svg', mistral: 'mistral.svg', grok: 'grok.svg', together: 'together.svg',
    perplexity: 'perplexity.svg', nvidia: 'nvidia.svg', copilot: 'copilot.svg', magpie: 'magpie.svg',
    workbuddy: 'workbuddy.svg', 'workbuddy-ai': 'workbuddy.svg', qoder: 'qoder.svg',
    'qoder-cn': 'qoder.svg', 'qoder-team': 'qoder.svg', qwenwork: 'qwenwork.png',
    'qwenwork-enterprise': 'qwenwork.png', 'qwenwork-intl': 'qwenwork.png', 'opencode-zen': 'opencode.png'
  }
  const FAMILIES = [
    [/deepseek|^ds[-_]/, 'deepseek'], [/^gpt|^o[134]($|[-_])|codex|chatgpt/, 'openai'],
    [/claude|^(sonnet|opus|haiku)/, 'anthropic'], [/gemini|gemma/, 'gemini'], [/qwen|qwq/, 'qwen'],
    [/kimi|moonshot/, 'kimi'], [/glm|zhipu/, 'zai'], [/minimax/, 'minimax'], [/hunyuan|^hy[0-9]/, 'hunyuan'],
    [/doubao|seedance/, 'doubao'], [/grok/, 'grok'], [/mistral|codestral|mixtral/, 'mistral'],
    [/ernie/, 'wenxin'], [/^step-/, 'stepfun'], [/sonar/, 'perplexity']
  ]
  const PRICE_RULES = [
    [/gpt-5-nano/, 0.05, 0.4], [/gpt-5-mini/, 0.25, 2], [/(?:^|[/_-])gpt-5(?:\b|[-_.])/, 1.25, 10],
    [/gpt-4\.1-nano/, 0.1, 0.4], [/gpt-4\.1-mini/, 0.4, 1.6], [/gpt-4\.1/, 2, 8],
    [/gpt-4o-mini/, 0.15, 0.6], [/gpt-4o/, 2.5, 10], [/o4-mini/, 1.1, 4.4],
    [/(?:^|[/_-])o3(?:\b|[-_.])/, 2, 8], [/(?:^|[/_-])o1(?:\b|[-_.])/, 15, 60],
    [/claude.*opus-4/, 15, 75], [/claude.*sonnet-4/, 3, 15], [/claude.*haiku-4/, 1, 5],
    [/claude-3-7-sonnet/, 3, 15], [/claude-3-5-haiku/, 0.8, 4], [/claude-3-5-sonnet/, 3, 15],
    [/gemini-2\.5-pro/, 1.25, 10], [/gemini-2\.5-flash/, 0.3, 2.5], [/gemini-2\.0-flash/, 0.1, 0.4],
    [/gemini-1\.5-flash/, 0.075, 0.3], [/deepseek.*(?:reasoner|r1)/, 0.55, 2.19], [/deepseek/, 0.27, 1.1],
    [/qwen3-coder-plus/, 1, 4], [/qwen3-coder/, 0.3, 1.2], [/qwen3-max/, 1.2, 6], [/qwen-max/, 1.6, 6.4],
    [/qwen-plus/, 0.4, 1.2], [/qwen-turbo/, 0.05, 0.2], [/qwen|qwq/, 0.3, 1.2],
    [/glm-4\.5-air|glm-4-flash/, 0.1, 0.4], [/glm-4\.6|glm-4\.5|glm-4-plus|glm-4/, 0.6, 2.2],
    [/kimi-k2/, 0.6, 2.5], [/moonshot-v1-8k/, 0.2, 2], [/moonshot-v1-32k/, 1, 3],
    [/moonshot-v1-128k/, 2, 5], [/kimi|moonshot/, 0.6, 2.5], [/minimax-m2/, 0.3, 1.2],
    [/minimax/, 0.2, 1.1], [/doubao.*flash|seed.*flash/, 0.04, 0.4], [/doubao-seed/, 0.11, 1.1],
    [/doubao/, 0.11, 0.28], [/hunyuan|(?:^|[/_-])hy[0-9]/, 0.14, 0.28], [/ernie/, 0.11, 0.44],
    [/grok-4-fast/, 0.2, 0.5], [/grok/, 3, 15], [/mistral-large/, 2, 6], [/codestral/, 0.3, 0.9],
    [/mixtral/, 0.7, 0.7], [/step-2-mini/, 0.14, 0.14], [/step-/, 0.5, 1.5],
    [/baichuan4/, 1.4, 1.4], [/yi-lightning/, 0.14, 0.14], [/sonar/, 1, 1]
  ]
  const I18N = {
    zh: {
      kicker: '用量与花费', title: 'AI 监控', subtitle: '按模型查看 AI 花费、Token 消耗与使用时段',
      period: '近 28 天', refresh: '刷新', overview: '总览', modelsTab: '模型花费', trendsTab: '趋势与时段', details: '消耗明细',
      recordCount: '{count} 条记录', totalSpend: '近 28 天估算花费', totalSpendHint: '参考单价估算', unpricedCount: '{count} 个模型未定价',
      tokens28: 'Token 总量', estimated: '包含估算值', returned: '按渠道返回统计', calls: '调用次数', callsHint: '成功返回的 AI 请求',
      avgCost: '平均每次花费', avgCostHint: '按已定价模型计算', activeDays: '活跃天数', activeDaysHint: '近 28 天内有调用',
      modelsTitle: '模型花费', modelsHint: '按花费排序 · 点击行查看调用明细', allModelsLink: '全部模型', modelsPriceTip: '花费按参考单价估算，可点击编辑单价',
      usage: '用量', costShare: '花费占比', todaySpend: '今日花费', callsUnit: '次',
      trendTitle: '花费趋势', trendHint: '最近 14 天', trendCost: '花费', trendTokens: 'Token', unpricedHint: '未定价模型不计入花费，切换 Token 查看全部用量。',
      viewTrends: '趋势与时段', heatTitle: '使用热力图', heatHint: '近 28 天，按星期与小时统计 Token 消耗', heatLess: '少', heatMore: '多',
      kindTitle: '用途分布', kindHint: '按调用类型拆分花费',
      kinds: { ask: 'AI 对话', reply: '回复', draft: '起草', summary: '摘要', translate: '翻译', rewrite: '改写' },
      trendsTitle: '趋势与时段', trendsHint: '最近 14 天花费趋势与近 28 天使用热力图',
      detailTitle: '消耗明细', detailHint: '每次 AI 调用的模型、Token、花费和耗时', allModels: '全部模型', allKinds: '全部类型',
      time: '时间', kind: '类型', model: '模型 / 渠道', input: '输入', output: '输出', total: '合计', cost: '花费', duration: '耗时',
      callsColumn: '调用', priceColumn: '参考单价', unpriced: '未定价', setPrice: '设置单价', editPrice: '编辑单价',
      emptyTitle: '还没有 AI 消耗记录', emptyText: '使用摘要、翻译、回复或 AI 对话后，这里会自动出现明细。',
      loading: '正在读取 AI 用量…', loadError: '读取 AI 用量失败：{message}',
      priceTitle: '设置模型单价', priceHint: '填写每 100 万 Token 的美元价格，仅保存在本机，用于估算该模型的花费。',
      priceInput: '输入单价', priceOutput: '输出单价', priceUnit: 'USD / 1M tokens', priceInvalid: '请输入大于等于 0 的有效价格',
      save: '保存', cancel: '取消', reset: '恢复参考价', priceShort: '{input} / {output}'
    },
    en: {
      kicker: 'Usage & cost', title: 'AI Monitor', subtitle: 'Track AI cost, token usage, and time patterns by model',
      period: 'Last 28 days', refresh: 'Refresh', overview: 'Overview', modelsTab: 'Models', trendsTab: 'Trends & time', details: 'Usage details',
      recordCount: '{count} records', totalSpend: 'Estimated spend · 28 days', totalSpendHint: 'Estimated from list prices', unpricedCount: '{count} unpriced models',
      tokens28: 'Total tokens', estimated: 'Includes estimates', returned: 'Reported by provider', calls: 'Calls', callsHint: 'Successful AI requests',
      avgCost: 'Average per call', avgCostHint: 'For priced models', activeDays: 'Active days', activeDaysHint: 'Days with calls in last 28 days',
      modelsTitle: 'Spend by model', modelsHint: 'Sorted by cost · Select a row for details', allModelsLink: 'All models', modelsPriceTip: 'Estimated from reference prices · Click to edit rates',
      usage: 'Usage', costShare: 'Cost share', todaySpend: 'Spent today', callsUnit: 'calls',
      trendTitle: 'Spend trend', trendHint: 'Last 14 days', trendCost: 'Cost', trendTokens: 'Tokens', unpricedHint: 'Unpriced models are excluded from cost. Switch to Tokens to see all usage.',
      viewTrends: 'Trends & time', heatTitle: 'Usage heatmap', heatHint: 'Tokens by weekday and hour over the last 28 days', heatLess: 'Less', heatMore: 'More',
      kindTitle: 'Spend by use', kindHint: 'Split by call type',
      kinds: { ask: 'AI chat', reply: 'Reply', draft: 'Draft', summary: 'Summary', translate: 'Translate', rewrite: 'Rewrite' },
      trendsTitle: 'Trends & time', trendsHint: 'Spend over the last 14 days and usage heatmap over the last 28 days',
      detailTitle: 'Usage details', detailHint: 'Model, tokens, cost, and duration for each AI call', allModels: 'All models', allKinds: 'All types',
      time: 'Time', kind: 'Type', model: 'Model / provider', input: 'Input', output: 'Output', total: 'Total', cost: 'Cost', duration: 'Duration',
      callsColumn: 'Calls', priceColumn: 'Reference price', unpriced: 'Unpriced', setPrice: 'Set price', editPrice: 'Edit price',
      emptyTitle: 'No AI usage yet', emptyText: 'Details appear here after you use summary, translation, reply, or AI chat.',
      loading: 'Loading AI usage…', loadError: 'Failed to load AI usage: {message}',
      priceTitle: 'Set model price', priceHint: 'Enter the USD price per 1M tokens. Stored locally for cost estimates.',
      priceInput: 'Input price', priceOutput: 'Output price', priceUnit: 'USD / 1M tokens', priceInvalid: 'Enter a valid price greater than or equal to 0',
      save: 'Save', cancel: 'Cancel', reset: 'Reset to reference', priceShort: '{input} / {output}'
    }
  }

  let lang = 'zh'
  const state = {
    events: [], totalEvents: 0, loaded: false, error: '',
    tab: 'overview', modelFilter: 'all', kindFilter: 'all', trendMetric: 'cost',
    prices: {}, priceEdit: null
  }

  function t(key, vars) {
    let text = (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key
    if (vars) text = text.replace(/\{(\w+)\}/g, (_, name) => vars[name] === undefined ? '' : String(vars[name]))
    return text
  }
  function locale() { return lang === 'en' ? 'en-US' : 'zh-CN' }
  function esc(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))
  }
  function num(value) { return new Intl.NumberFormat(locale()).format(value) }
  function startOfDay(value) { const d = new Date(value); d.setHours(0, 0, 0, 0); return d.getTime() }
  function shortDate(value) { return new Date(value).toLocaleDateString(locale(), { month: 'numeric', day: 'numeric' }) }
  function dateTime(value) { return new Date(value).toLocaleString(locale(), { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) }
  function duration(value) { return value < 1000 ? `${Math.round(value)} ms` : `${(value / 1000).toFixed(1)} s` }
  function formatCost(value) {
    if (value === null || value === undefined || !Number.isFinite(value)) return '—'
    if (value === 0) return '$0.00'
    if (value < 0.01) return `$${value.toFixed(4)}`
    if (value < 1) return `$${value.toFixed(3)}`
    return `$${value.toFixed(2)}`
  }
  function compactNumber(value) {
    if (value >= 1000000) return `${(value / 1000000).toFixed(value >= 10000000 ? 0 : 1)}M`
    if (value >= 10000) return `${(value / 1000).toFixed(0)}k`
    if (value >= 1000) return `${(value / 1000).toFixed(1)}k`
    return String(value)
  }
  function rateText(value) { return `$${Number(value.toFixed(4))}` }
  function defaultPrice(model) {
    const normalized = String(model || '').trim().toLowerCase()
    const rule = PRICE_RULES.find(([pattern]) => pattern.test(normalized))
    return rule ? { input: rule[1], output: rule[2] } : null
  }
  function priceFor(model) {
    const key = String(model || '').trim().toLowerCase()
    return state.prices[key] || defaultPrice(model)
  }
  function costFor(event) {
    const price = priceFor(event.model)
    if (!price) return null
    return (event.promptTokens * price.input + event.completionTokens * price.output) / 1000000
  }
  function modelColor(model) {
    const normalized = model.toLowerCase()
    const brand = MODEL_BRAND_COLORS.find(([pattern]) => pattern.test(normalized))
    if (brand) return brand[1]
    let hash = 0
    for (let i = 0; i < normalized.length; i += 1) hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0
    return MODEL_COLORS[hash % MODEL_COLORS.length]
  }
  function logoKey(model) {
    const lower = String(model || '').toLowerCase()
    const parts = lower.split('/')
    const name = parts[parts.length - 1] || ''
    const family = FAMILIES.find(([pattern]) => pattern.test(name))
    if (family) return family[1]
    const owner = parts.length > 1 ? parts[0] : ''
    return LOGO_FILES[owner] ? owner : ''
  }
  function logoHTML(model) {
    const key = logoKey(model)
    const file = key && LOGO_FILES[key]
    if (file) return `<img src="logos/${file}" alt="" draggable="false">`
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3Z"/><path d="M4.5 7.5 12 12l7.5-4.5M12 12v9"/></svg>'
  }

  function compute() {
    const now = Date.now()
    const windowStart = startOfDay(now - 27 * DAY)
    const recent = state.events.filter(event => event.at >= windowStart).sort((a, b) => a.at - b.at)
    const totalTokens = recent.reduce((sum, event) => sum + event.totalTokens, 0)
    const activeDays = new Set(recent.map(event => startOfDay(event.at))).size
    const groups = new Map()
    for (const event of recent) {
      const price = priceFor(event.model)
      const cost = costFor(event)
      let item = groups.get(event.model)
      if (!item) {
        item = { model: event.model, providers: new Set(), calls: 0, tokens: 0, cost: cost === null ? null : 0, price }
        groups.set(event.model, item)
      }
      item.calls += 1
      item.tokens += event.totalTokens
      if (item.providers.size < 3 && event.provider) item.providers.add(event.provider)
      if (item.cost !== null && cost !== null) item.cost += cost
    }
    const list = [...groups.values()].map(item => ({
      ...item,
      provider: [...item.providers].join(' / ') || '—',
      color: modelColor(item.model),
      share: null
    }))
    list.sort((a, b) => {
      if (a.cost !== null && b.cost !== null) return b.cost - a.cost
      if (a.cost !== null) return -1
      if (b.cost !== null) return 1
      return b.tokens - a.tokens
    })
    const totalCost = list.reduce((sum, item) => sum + (item.cost ?? 0), 0)
    for (const item of list) item.share = item.cost !== null && totalCost > 0 ? (item.cost / totalCost) * 100 : null
    const pricedCount = list.filter(item => item.cost !== null).length
    const unpricedCount = list.length - pricedCount
    const hasCost = pricedCount > 0
    const avgCostPerCall = hasCost && recent.length ? totalCost / recent.length : null

    let todaySpend = null
    const todayStart = startOfDay(now)
    for (const event of recent) {
      if (event.at < todayStart) continue
      const cost = costFor(event)
      if (cost === null) continue
      todaySpend = (todaySpend || 0) + cost
    }
    const topModel = list.find(item => item.cost !== null) || list[0] || null

    const heatCells = Array.from({ length: 7 }, () => Array.from({ length: 24 }, () => ({ tokens: 0, calls: 0 })))
    for (const event of recent) {
      const date = new Date(event.at)
      const weekday = (date.getDay() + 6) % 7
      const hour = date.getHours()
      heatCells[weekday][hour].tokens += event.totalTokens
      heatCells[weekday][hour].calls += 1
    }
    const heatMax = Math.max(1, ...heatCells.flat().map(cell => cell.tokens))

    const kindStats = KIND_ORDER.map(kind => {
      const items = recent.filter(event => event.kind === kind)
      let cost = 0
      let priced = false
      for (const event of items) {
        const value = costFor(event)
        if (value === null) continue
        cost += value
        priced = true
      }
      return {
        kind, calls: items.length,
        tokens: items.reduce((sum, event) => sum + event.totalTokens, 0),
        cost: priced ? cost : null
      }
    })
    const kindByCost = kindStats.some(item => item.cost !== null)
    const maxKindRaw = Math.max(...kindStats.map(item => kindByCost ? (item.cost ?? 0) : item.tokens), 0)
    const maxKind = maxKindRaw > 0 ? maxKindRaw : 1

    const trendDays = Array.from({ length: 14 }, (_, index) => {
      const start = startOfDay(now - (13 - index) * DAY)
      const end = start + DAY
      const values = {}
      let total = 0
      for (const event of recent) {
        if (event.at < start || event.at >= end) continue
        const value = state.trendMetric === 'cost' ? costFor(event) : event.totalTokens
        if (value === null) continue
        values[event.model] = (values[event.model] || 0) + value
        total += value
      }
      return { day: start, values, total }
    })
    const trendTotal = trendDays.reduce((sum, item) => sum + item.total, 0)

    const miniDays = Array.from({ length: 14 }, (_, index) => {
      const start = startOfDay(now - (13 - index) * DAY)
      const end = start + DAY
      let value = 0
      for (const event of recent) {
        if (event.at < start || event.at >= end) continue
        const itemValue = hasCost ? costFor(event) : event.totalTokens
        if (itemValue === null) continue
        value += itemValue
      }
      return { day: start, value }
    })
    return {
      now, recent, totalTokens, activeDays, modelStats: { list, totalCost, unpricedCount, pricedCount },
      hasCost, avgCostPerCall, todaySpend, topModel, heatCells, heatMax, kindStats, kindByCost, maxKind,
      trendDays, trendTotal, miniDays
    }
  }

  function heatmapHTML(data) {
    const weekdays = lang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['一', '二', '三', '四', '五', '六', '日']
    let html = '<div class="ai-heat-grid"><span></span>'
    for (let hour = 0; hour < 24; hour += 1) html += `<span class="ai-heat-hour">${hour % 3 === 0 ? hour : ''}</span>`
    data.heatCells.forEach((hours, weekday) => {
      html += `<div class="ai-heat-row"><span class="ai-heat-day">${weekdays[weekday]}</span>`
      hours.forEach((cell, hour) => {
        const ratio = cell.tokens / data.heatMax
        const style = cell.tokens > 0 ? ` style="background-color:color-mix(in srgb, var(--mon-accent) ${Math.round((0.14 + ratio * 0.78) * 100)}%, transparent)"` : ''
        const dayLabel = lang === 'en' ? weekdays[weekday] : `周${weekdays[weekday]}`
        const title = `${dayLabel} ${String(hour).padStart(2, '0')}:00 · ${num(cell.tokens)} tokens · ${cell.calls}`
        html += `<span class="ai-heat-cell${cell.tokens > 0 ? ' filled' : ''}"${style} title="${esc(title)}"></span>`
      })
      html += '</div>'
    })
    return `${html}</div>`
  }

  function miniTrendSVG(data) {
    const width = 560, height = 108, left = 2, right = 2, top = 10, bottom = 18
    const rawMax = Math.max(...data.miniDays.map(item => item.value), 0)
    const max = rawMax > 0 ? rawMax : 1
    const points = data.miniDays.map((item, index) => ({
      ...item,
      x: left + (index / (data.miniDays.length - 1)) * (width - left - right),
      y: top + (height - top - bottom) * (1 - item.value / max)
    }))
    const line = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ')
    const area = `${line} L${points[points.length - 1].x},${height - bottom} L${points[0].x},${height - bottom} Z`
    let dots = ''
    for (const point of points) {
      if (point.value > 0) dots += `<circle class="ai-mini-dot" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="2.2"><title>${esc(shortDate(point.day))} · ${data.hasCost ? formatCost(point.value) : `${num(point.value)} tokens`}</title></circle>`
    }
    let labels = ''
    for (const index of [0, 6, 13]) {
      const point = points[index]
      if (!point) continue
      const anchor = index === 0 ? 'start' : index === 13 ? 'end' : 'middle'
      labels += `<text class="ai-mini-label" x="${point.x.toFixed(1)}" y="${height - 3}" text-anchor="${anchor}">${esc(shortDate(point.day))}</text>`
    }
    return `<svg class="ai-mini-chart" viewBox="0 0 ${width} ${height}" fill="none"><path class="ai-mini-area" d="${area}"/><path class="ai-mini-line" d="${line}"/>${dots}${labels}</svg>`
  }

  function trendSVG(data) {
    const width = 1000, height = 220, left = 52, right = 16, top = 14, bottom = 26
    const usableWidth = width - left - right
    const usableHeight = height - top - bottom
    const rawMax = Math.max(...data.trendDays.map(item => item.total), 0)
    const max = rawMax > 0 ? rawMax : 1
    const slot = usableWidth / data.trendDays.length
    const barWidth = Math.max(10, Math.min(28, slot * 0.42))
    const bars = data.trendDays.map((item, index) => {
      const x = left + slot * index + (slot - barWidth) / 2
      let cursor = top + usableHeight
      const segments = []
      for (const stat of data.modelStats.list) {
        const value = item.values[stat.model]
        if (!value) continue
        const segmentHeight = (value / max) * usableHeight
        cursor -= segmentHeight
        segments.push({ model: stat.model, color: stat.color, x, y: cursor, height: segmentHeight, value })
      }
      return { ...item, x, centerX: x + barWidth / 2, segments }
    })
    let html = `<svg class="ai-trend-chart" viewBox="0 0 ${width} ${height}" fill="none" aria-label="${esc(t('trendTitle'))}">`
    for (const ratio of [0, 0.5, 1]) {
      const y = top + usableHeight * ratio
      const axisValue = max * (1 - ratio)
      const axisLabel = state.trendMetric === 'cost' ? formatCost(axisValue) : compactNumber(Math.round(axisValue))
      html += `<line class="ai-trend-grid" x1="${left}" x2="${width - right}" y1="${y}" y2="${y}"/><text class="ai-trend-axis" x="${left - 10}" y="${y + 3}" text-anchor="end">${esc(axisLabel)}</text>`
    }
    bars.forEach((bar, index) => {
      for (const segment of bar.segments) {
        const title = `${shortDate(bar.day)} · ${segment.model} · ${state.trendMetric === 'cost' ? formatCost(segment.value) : `${num(segment.value)} tokens`}`
        html += `<rect x="${segment.x.toFixed(1)}" y="${segment.y.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${Math.max(1.5, segment.height).toFixed(1)}" rx="3" fill="${segment.color}" opacity=".92"><title>${esc(title)}</title></rect>`
      }
      if (index % 3 === 0 || index === bars.length - 1) {
        html += `<text class="ai-trend-label" x="${bar.centerX.toFixed(1)}" y="${height - 8}" text-anchor="middle">${esc(shortDate(bar.day))}</text>`
      }
    })
    return `${html}</svg>`
  }

  function kindRows(data) {
    return data.kindStats.map(item => {
      const value = data.kindByCost ? (item.cost || 0) : item.tokens
      const width = value ? Math.max(3, (value / data.maxKind) * 100) : 0
      const display = data.kindByCost ? formatCost(item.cost) : compactNumber(item.tokens)
      return `<div class="ai-kind-row"><span class="ai-kind-name">${esc(t('kinds')[item.kind] || item.kind)}</span><span class="ai-kind-track"><i style="width:${width.toFixed(1)}%"></i></span><span class="ai-kind-value">${esc(display)}</span><small>${item.calls}</small></div>`
    }).join('')
  }

  function overviewHTML(data) {
    const top = data.topModel
    const rows = data.modelStats.list.slice(0, 5).map((item, index) => `
      <div class="ai-board-row" data-action="model" data-model="${esc(item.model)}">
        <div class="ai-model-id"><span class="ai-model-logo">${logoHTML(item.model)}</span><div><b title="${esc(item.model)}">${esc(item.model)}</b><span title="${esc(item.provider)}">${esc(item.provider)}</span></div><i class="ai-board-rank">${String(index + 1).padStart(2, '0')}</i></div>
        <span class="ai-board-usage">${num(item.calls)} ${esc(t('callsUnit'))} · ${num(item.tokens)} Token</span>
        <span class="ai-board-cost${item.cost === null ? ' unpriced' : ''}">${item.cost === null ? esc(t('unpriced')) : formatCost(item.cost)}</span>
        <div class="ai-board-share"><span class="ai-track"><i style="width:${item.share === null ? 0 : Math.max(3, item.share)}%"></i></span><em>${item.share === null ? '—' : `${item.share.toFixed(item.share >= 10 ? 0 : 1)}%`}</em></div>
      </div>`).join('')
    return `
      <div class="ai-summary-strip">
        <div class="ai-summary-main">
          <span class="ai-summary-label">${esc(t('totalSpend'))}</span>
          <div class="ai-summary-amount">${data.hasCost ? formatCost(data.modelStats.totalCost) : '—'}<small>USD</small></div>
          <div class="ai-summary-note"><span>${esc(t('totalSpendHint'))}</span>${data.modelStats.unpricedCount > 0 ? `<em>${esc(t('unpricedCount', { count: data.modelStats.unpricedCount }))}</em>` : ''}</div>
        </div>
        <div class="ai-summary-item"><span>${esc(t('tokens28'))}</span><b>${num(data.totalTokens)}</b><em>${esc(data.recent.some(e => e.estimated) ? t('estimated') : t('returned'))}</em></div>
        <div class="ai-summary-item"><span>${esc(t('calls'))}</span><b>${num(data.recent.length)}</b><em>${esc(t('callsHint'))}</em></div>
        <div class="ai-summary-item"><span>${esc(t('avgCost'))}</span><b>${data.avgCostPerCall === null ? '—' : formatCost(data.avgCostPerCall)}</b><em>${esc(t('avgCostHint'))}</em></div>
        <div class="ai-summary-item"><span>${esc(t('activeDays'))}</span><b>${num(data.activeDays)}</b><em>${esc(t('activeDaysHint'))}</em></div>
      </div>
      <div class="ai-overview-grid">
        <section class="ai-card ai-model-board">
          <div class="ai-section-head"><div><h2>${esc(t('modelsTitle'))}</h2><p>${esc(t('modelsHint'))}</p></div><button class="ai-text-link" data-action="tab" data-tab="models">${esc(t('allModelsLink'))} →</button></div>
          <div class="ai-board-head"><span>${esc(t('model'))}</span><span>${esc(t('usage'))}</span><span>${esc(t('cost'))}</span><span>${esc(t('costShare'))}</span></div>
          ${rows || `<div class="ai-empty"><b>${esc(t('emptyTitle'))}</b><span>${esc(t('emptyText'))}</span></div>`}
        </section>
        <div class="ai-overview-side">
          <section class="ai-card ai-mini-trend">
            <div class="ai-section-head"><div><h2>${esc(t('trendTitle'))}</h2><p>${esc(t('trendHint'))}</p></div><button class="ai-text-link" data-action="tab" data-tab="trends">${esc(t('viewTrends'))} →</button></div>
            ${miniTrendSVG(data)}
            <div class="ai-mini-foot"><span>${esc(t('todaySpend'))}</span><b>${data.todaySpend === null ? '—' : formatCost(data.todaySpend)}</b>${top ? `<span class="ai-mini-top">${logoHTML(top.model)} ${esc(top.model)}</span>` : ''}</div>
          </section>
          <section class="ai-card ai-mini-kind">
            <div class="ai-section-head"><div><h2>${esc(t('kindTitle'))}</h2><p>${esc(t('kindHint'))}</p></div></div>
            <div class="ai-kind-list">${kindRows(data)}</div>
          </section>
        </div>
      </div>
      <section class="ai-card ai-heat-card ai-overview-heat">
        <div class="ai-section-head"><div><h2>${esc(t('heatTitle'))}</h2><p>${esc(t('heatHint'))}</p></div><span class="ai-heat-legend">${esc(t('heatLess'))} <i></i><i></i><i></i><i></i><i></i> ${esc(t('heatMore'))}</span></div>
        ${heatmapHTML(data)}
      </section>`
  }

  function modelsHTML(data) {
    const rows = data.modelStats.list.map(item => {
      const price = item.price
      const action = item.cost === null
        ? `<button class="ai-inline-btn" data-action="price" data-model="${esc(item.model)}">${esc(t('setPrice'))}</button>`
        : `<button class="ai-icon-btn" data-action="price" data-model="${esc(item.model)}" title="${esc(t('editPrice'))}" aria-label="${esc(t('editPrice'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>`
      return `<div class="ai-models-row" data-action="model" data-model="${esc(item.model)}">
        <div class="ai-model-id"><span class="ai-model-logo">${logoHTML(item.model)}</span><div><b title="${esc(item.model)}">${esc(item.model)}</b><span title="${esc(item.provider)}">${esc(item.provider)}</span></div></div>
        <span>${num(item.calls)}</span><span>${num(item.tokens)}</span>
        <span class="ai-rate-cell">${price ? esc(t('priceShort', { input: rateText(price.input), output: rateText(price.output) })) : '—'}</span>
        <span class="ai-models-cost${item.cost === null ? ' unpriced' : ''}">${item.cost === null ? esc(t('unpriced')) : formatCost(item.cost)}</span>
        <div class="ai-board-share"><span class="ai-track"><i style="width:${item.share === null ? 0 : Math.max(3, item.share)}%"></i></span><em>${item.share === null ? '—' : `${item.share.toFixed(item.share >= 10 ? 0 : 1)}%`}</em></div>
        <span>${action}</span>
      </div>`
    }).join('')
    return `<div class="ai-tab-head"><div><h2>${esc(t('modelsTitle'))}</h2><p>${esc(t('modelsHint'))}</p></div><span class="ai-tab-note">${esc(t('modelsPriceTip'))}</span></div>
      <section class="ai-card ai-models-table">
        <div class="ai-models-row head"><span>${esc(t('model'))}</span><span>${esc(t('callsColumn'))}</span><span>Token</span><span>${esc(t('priceColumn'))}</span><span>${esc(t('cost'))}</span><span>${esc(t('costShare'))}</span><span></span></div>
        ${rows || `<div class="ai-empty"><b>${esc(t('emptyTitle'))}</b><span>${esc(t('emptyText'))}</span></div>`}
      </section>`
  }

  function trendsHTML(data) {
    const legend = data.modelStats.list.filter(item => state.trendMetric !== 'cost' || item.cost !== null).slice(0, 6)
      .map(item => `<span><i style="background:${item.color}"></i>${logoHTML(item.model)}<b title="${esc(item.model)}">${esc(item.model)}</b></span>`).join('')
    const total = state.trendMetric === 'cost' ? formatCost(data.trendTotal) : `${compactNumber(data.trendTotal)} Token`
    return `<div class="ai-tab-head"><div><h2>${esc(t('trendsTitle'))}</h2><p>${esc(t('trendsHint'))}</p></div></div>
      <section class="ai-card ai-trend-card">
        <div class="ai-section-head">
          <div><h2>${esc(t('trendTitle'))}</h2><p>${esc(t('trendHint'))}</p></div>
          <div class="ai-trend-tools"><b>${total}</b><div class="ai-metric-toggle">
            <button class="${state.trendMetric === 'cost' ? 'active' : ''}" data-action="metric" data-metric="cost">${esc(t('trendCost'))}</button>
            <button class="${state.trendMetric === 'tokens' ? 'active' : ''}" data-action="metric" data-metric="tokens">${esc(t('trendTokens'))}</button>
          </div></div>
        </div>
        ${state.trendMetric === 'cost' && data.modelStats.unpricedCount > 0 ? `<p class="ai-trend-note">${esc(t('unpricedHint'))}</p>` : ''}
        ${trendSVG(data)}
        ${legend ? `<div class="ai-trend-legend">${legend}</div>` : ''}
      </section>
      <section class="ai-card ai-heat-card">
        <div class="ai-section-head"><div><h2>${esc(t('heatTitle'))}</h2><p>${esc(t('heatHint'))}</p></div><span class="ai-heat-legend">${esc(t('heatLess'))} <i></i><i></i><i></i><i></i><i></i> ${esc(t('heatMore'))}</span></div>
        ${heatmapHTML(data)}
      </section>`
  }

  function detailsHTML(data) {
    const models = [...new Set(state.events.map(event => event.model))].sort((a, b) => a.localeCompare(b))
    const events = state.events
      .filter(event => (state.kindFilter === 'all' || event.kind === state.kindFilter) && (state.modelFilter === 'all' || event.model === state.modelFilter))
      .slice().sort((a, b) => b.at - a.at)
    const modelOptions = models.map(model => `<option value="${esc(model)}"${model === state.modelFilter ? ' selected' : ''}>${esc(model)}</option>`).join('')
    const kindOptions = KIND_ORDER.map(kind => `<option value="${kind}"${kind === state.kindFilter ? ' selected' : ''}>${esc(t('kinds')[kind])}</option>`).join('')
    const rows = events.map(event => {
      const cost = costFor(event)
      return `<div class="ai-detail-row">
        <span>${esc(dateTime(event.at))}</span>
        <span class="ai-detail-kind"><i style="background:${KIND_COLORS[event.kind] || 'var(--mon-accent)'}"></i>${esc(t('kinds')[event.kind] || event.kind)}</span>
        <span class="ai-detail-model"><span class="ai-model-logo">${logoHTML(event.model)}</span><span><b title="${esc(event.model)}">${esc(event.model)}</b><small title="${esc(event.provider)}">${esc(event.provider)}</small></span></span>
        <span>${event.estimated ? '≈' : ''}${num(event.promptTokens)}</span>
        <span>${event.estimated ? '≈' : ''}${num(event.completionTokens)}</span>
        <span class="ai-detail-total">${event.estimated ? '≈' : ''}${num(event.totalTokens)}</span>
        <span class="ai-detail-cost${cost === null ? ' unpriced' : ''}">${formatCost(cost)}</span>
        <span>${duration(event.durationMs)}</span>
      </div>`
    }).join('')
    return `<section class="ai-card ai-detail-card">
      <div class="ai-section-head">
        <div><h2>${esc(t('detailTitle'))}</h2><p>${esc(t('detailHint'))}</p></div>
        <div class="ai-detail-filters">
          <select class="ai-select" data-filter="model"><option value="all">${esc(t('allModels'))}</option>${modelOptions}</select>
          <select class="ai-select" data-filter="kind"><option value="all">${esc(t('allKinds'))}</option>${kindOptions}</select>
        </div>
      </div>
      <div class="ai-detail-table">
        <div class="ai-detail-row ai-detail-header"><span>${esc(t('time'))}</span><span>${esc(t('kind'))}</span><span>${esc(t('model'))}</span><span>${esc(t('input'))}</span><span>${esc(t('output'))}</span><span>${esc(t('total'))}</span><span>${esc(t('cost'))}</span><span>${esc(t('duration'))}</span></div>
        ${rows || `<div class="ai-empty"><b>${esc(t('emptyTitle'))}</b><span>${esc(t('emptyText'))}</span></div>`}
      </div>
    </section>`
  }

  function priceModalHTML() {
    const edit = state.priceEdit
    if (!edit) return ''
    const price = priceFor(edit.model)
    const isOverride = Object.prototype.hasOwnProperty.call(state.prices, edit.model.toLowerCase())
    return `<div class="price-backdrop" data-action="backdrop">
      <div class="price-modal" role="dialog" aria-modal="true">
        <div class="price-modal-head"><h2>${esc(t('priceTitle'))}</h2><span class="grow"></span><button class="ai-icon-btn" data-action="cancel-price" aria-label="${esc(t('cancel'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
        <div class="price-modal-body">
          <div class="price-model"><span class="ai-model-logo">${logoHTML(edit.model)}</span><div><b>${esc(edit.model)}</b><small>${esc(edit.provider)}</small></div></div>
          <p class="price-hint">${esc(t('priceHint'))}</p>
          <div class="price-fields">
            <label><span>${esc(t('priceInput'))}</span><div class="price-input"><span>$</span><input data-field="input" inputmode="decimal" placeholder="0.00" value="${esc(edit.input ?? (price ? String(price.input) : ''))}"></div><small>${esc(t('priceUnit'))}</small></label>
            <label><span>${esc(t('priceOutput'))}</span><div class="price-input"><span>$</span><input data-field="output" inputmode="decimal" placeholder="0.00" value="${esc(edit.output ?? (price ? String(price.output) : ''))}"></div><small>${esc(t('priceUnit'))}</small></label>
          </div>
          ${edit.error ? `<p class="price-error">${esc(edit.error)}</p>` : ''}
        </div>
        <div class="price-foot">
          ${isOverride ? `<button class="price-btn" data-action="reset-price">${esc(t('reset'))}</button>` : ''}
          <span class="grow"></span>
          <button class="price-btn" data-action="cancel-price">${esc(t('cancel'))}</button>
          <button class="price-btn primary" data-action="save-price">${esc(t('save'))}</button>
        </div>
      </div>
    </div>`
  }

  function render() {
    if (!state.loaded) {
      root.innerHTML = `<div class="ai-monitor-scroll"><div class="ai-empty"><b>${esc(t('loading'))}</b></div></div>`
      return
    }
    if (state.error && state.events.length === 0) {
      root.innerHTML = `<div class="ai-monitor-scroll"><div class="ai-error"><b>${esc(t('loadError', { message: state.error }))}</b></div></div>`
      return
    }
    const data = compute()
    const tabs = [
      ['overview', t('overview')], ['models', t('modelsTab')], ['trends', t('trendsTab')], ['details', t('details')]
    ].map(([id, label]) => `<button class="${state.tab === id ? 'active' : ''}" data-action="tab" data-tab="${id}">${esc(label)}</button>`).join('')
    let body = ''
    if (state.tab === 'overview') body = overviewHTML(data)
    else if (state.tab === 'models') body = modelsHTML(data)
    else if (state.tab === 'trends') body = trendsHTML(data)
    else body = detailsHTML(data)
    root.innerHTML = `<div class="ai-monitor-scroll">
      <header class="ai-monitor-head">
        <div class="ai-monitor-title"><span class="ai-monitor-kicker">${esc(t('kicker'))}</span><h1>${esc(t('title'))}</h1><p>${esc(t('subtitle'))}</p></div>
        <div class="ai-monitor-actions"><span class="ai-pill">${esc(t('period'))}</span><button class="ai-pill" data-action="refresh">${esc(t('refresh'))}</button></div>
      </header>
      <div class="ai-monitor-tabs">${tabs}<span class="ai-monitor-count">${esc(t('recordCount', { count: num(state.totalEvents) }))}</span></div>
      ${body}
    </div>${priceModalHTML()}`
  }

  async function load(silent) {
    if (!silent) { state.loaded = false; render() }
    try {
      const snapshot = await window.onemail.ai.usage(5000)
      state.events = snapshot.events || []
      state.totalEvents = snapshot.totalEvents || 0
      state.error = ''
    } catch (error) {
      state.error = error && error.message ? error.message : String(error)
    }
    state.loaded = true
    render()
  }

  async function savePrices() {
    try { await window.onemail.storage.set('prices', state.prices) } catch (error) {}
  }

  async function onClick(event) {
    const el = event.target.closest('[data-action]')
    if (!el) return
    const action = el.dataset.action
    if (action === 'backdrop') {
      if (event.target === el) { state.priceEdit = null; render() }
      return
    }
    if (action === 'tab') { state.tab = el.dataset.tab; render(); return }
    if (action === 'refresh') { await load(); return }
    if (action === 'metric') { state.trendMetric = el.dataset.metric; render(); return }
    if (action === 'model') { state.modelFilter = el.dataset.model; state.tab = 'details'; render(); return }
    if (action === 'price') {
      const model = el.dataset.model
      const item = compute().modelStats.list.find(entry => entry.model === model)
      const price = priceFor(model)
      state.priceEdit = { model, provider: item ? item.provider : '', input: price ? String(price.input) : '', output: price ? String(price.output) : '', error: '' }
      render()
      const input = root.querySelector('.price-input input')
      if (input) input.focus()
      return
    }
    if (action === 'cancel-price') { state.priceEdit = null; render(); return }
    if (action === 'save-price') {
      const edit = state.priceEdit
      if (!edit) return
      const inputEl = root.querySelector('[data-field="input"]')
      const outputEl = root.querySelector('[data-field="output"]')
      const inputRaw = inputEl ? inputEl.value.trim() : ''
      const outputRaw = outputEl ? outputEl.value.trim() : ''
      const inputValue = Number(inputRaw)
      const outputValue = Number(outputRaw)
      if (inputRaw === '' || outputRaw === '' || !Number.isFinite(inputValue) || inputValue < 0 || !Number.isFinite(outputValue) || outputValue < 0) {
        edit.input = inputRaw; edit.output = outputRaw; edit.error = t('priceInvalid'); render(); return
      }
      state.prices[edit.model.toLowerCase()] = { input: inputValue, output: outputValue }
      await savePrices()
      state.priceEdit = null
      render()
      return
    }
    if (action === 'reset-price') {
      const edit = state.priceEdit
      if (!edit) return
      delete state.prices[edit.model.toLowerCase()]
      await savePrices()
      state.priceEdit = null
      render()
    }
  }

  function applyLang(tokens) {
    const raw = String((tokens && tokens.lang) || navigator.language || 'zh').toLowerCase()
    lang = raw.indexOf('en') === 0 ? 'en' : 'zh'
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'
  }

  root.addEventListener('click', event => { void onClick(event) })
  root.addEventListener('change', event => {
    const select = event.target.closest('select[data-filter]')
    if (!select) return
    if (select.dataset.filter === 'model') state.modelFilter = select.value
    else state.kindFilter = select.value
    render()
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && state.priceEdit) { state.priceEdit = null; render() }
  })

  async function boot() {
    let tokens = {}
    try { tokens = await window.onemail.theme.get() } catch (error) {}
    applyLang(tokens)
    if (window.onemail.theme && window.onemail.theme.onChange) {
      window.onemail.theme.onChange(next => {
        const before = lang
        applyLang(next)
        if (before !== lang) render()
      })
    }
    try {
      const saved = await window.onemail.storage.get('prices')
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) state.prices = saved
    } catch (error) {}
    await load()
    window.setInterval(() => { if (!document.hidden && !state.priceEdit) void load(true) }, 20000)
  }

  void boot()
})()
