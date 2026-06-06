const app = document.querySelector("#app");
const toast = document.querySelector("#toast");

const data = {
  user: "Herra",
  date: "2024年5月20日",
  period: "日",
  calendar: [5, 5, 7, 8, 9, 10, 11, 12, 20, 22, 24, 25, 17, 18, 29, 27, 28, 29, 30],
  metrics: {
    day: {
      heart: { value: 72, unit: "bpm", status: "正常", series: [72, 78, 74, 82, 76, 85, 83, 91, 79, 88, 86, 93, 81, 92, 89, 101, 128, 90, 105, 94, 96, 87, 84, 80] },
      sleep: { hours: 7, minutes: 35, status: "良好", score: 92, series: [32, 63, 38, 55, 62, 44, 64, 57, 35, 61, 63, 48, 66, 40, 62, 65, 50, 66] },
      steps: { value: 8752, target: 10000, rate: 87, series: [0, 0, 16, 70, 120, 240, 380, 650, 900, 1180, 750, 1650, 1050, 2090, 1480, 2380, 1310, 1000, 510, 240, 80, 0, 0, 170] },
      food: { value: 1842, target: 2000, rate: 92, series: [423, 566, 653, 200] }
    },
    week: {
      heart: { value: 75, unit: "bpm", status: "稳定", series: [70, 78, 73, 80, 76, 81, 74] },
      sleep: { hours: 7, minutes: 12, status: "良好", score: 88, series: [60, 57, 49, 62, 54, 66, 61] },
      steps: { value: 8342, target: 10000, rate: 83, series: [8200, 7600, 9300, 6800, 8752, 10120, 7620] },
      food: { value: 1856, target: 2000, rate: 93, series: [1842, 1790, 1905, 1720, 1990, 1860, 1885] }
    },
    month: {
      heart: { value: 74, unit: "bpm", status: "正常", series: [71, 73, 75, 77, 74, 72, 76, 73, 75, 74, 78, 72] },
      sleep: { hours: 7, minutes: 5, status: "需关注", score: 82, series: [54, 59, 62, 51, 56, 58, 60, 57, 62, 53, 55, 59] },
      steps: { value: 8128, target: 10000, rate: 81, series: [7600, 8200, 7900, 8400, 8752, 8050, 9100, 7700, 8200, 7950, 8350, 8520] },
      food: { value: 1870, target: 2000, rate: 94, series: [1820, 1900, 1760, 1842, 1885, 1920, 1810, 1950, 1835, 1860, 1910, 1890] }
    }
  },
  sleep: {
    start: "23:45",
    end: "07:20",
    deep: "1小时20分钟",
    rem: "1小时20分钟",
    stages: ["awake", "light", "deep", "deep", "rem", "light", "light", "deep", "rem", "light", "awake", "light", "rem", "deep", "light", "awake", "light", "light", "deep", "rem", "light", "awake", "light", "deep", "rem", "light", "awake", "light"]
  },
  heartZones: [
    ["极限区", "> 160 bpm", "0分钟", "#ff746f"],
    ["无氧耐力", "140-160 bpm", "8分钟", "#ff8a84"],
    ["有氧耐力", "120-140 bpm", "22分钟", "#f2b866"],
    ["燃脂区", "100-120 bpm", "35分钟", "#f5c979"],
    ["热身区", "60-100 bpm", "2小时30分钟", "#9a91ed"]
  ],
  meals: {
    早餐: { total: 423, items: [["🍜", "燕麦粥", "180 kcal"], ["🥚", "水煮蛋", "70 kcal"], ["🫐", "蓝莓", "60 kcal"], ["🥛", "牛奶", "113 kcal"]] },
    午餐: { total: 653, items: [["🍚", "糙米饭", "116 kcal"], ["🍗", "鸡胸肉", "165 kcal"], ["🥦", "清炒西兰花", "82 kcal"], ["🥕", "胡萝卜", "60 kcal"], ["🍊", "橙子", "75 kcal"]] },
    晚餐: { total: 566, items: [["🥗", "藜麦沙拉", "206 kcal"], ["🥬", "三文鱼", "200 kcal"], ["🌽", "牛油果", "100 kcal"]] },
    加餐: { total: 200, items: [["🥜", "坚果", "150 kcal"], ["🍯", "酸奶", "50 kcal"]] }
  },
  ai: {
    score: 88,
    radar: [
      ["心肺健康", 85],
      ["睡眠质量", 88],
      ["运动能力", 82],
      ["营养均衡", 90],
      ["代谢水平", 87]
    ],
    summary: [
      ["平均心率", "72 bpm", "♡"],
      ["平均睡眠时长", "7小时12分钟", "◔"],
      ["平均步数", "8,342 步", "⌘"],
      ["平均热量摄入", "1,856 kcal", "♧"]
    ],
    tips: [
      ["运动建议", "每周进行 150 分钟中等强度有氧运动。本周可适当增加快走运动时长。"],
      ["饮食建议", "增加高质量优质蛋白的摄入，减少深夜高热量食物，保持膳食均衡。"],
      ["睡眠建议", "保持规律作息，确保每晚 7-8 小时高质量睡眠，有助于身体恢复。"],
      ["生活建议", "多喝水，保持心情愉悦。适当进行冥想或放松练习，减轻压力。"]
    ]
  },
  goals: {
    heart: 72,
    sleep: 7.5,
    steps: 10000,
    calories: 2000,
    water: 8
  },
  aiProviders: ["OpenAI", "DeepSeek", "通义千问", "Kimi", "本地规则引擎"],
  selectedApi: "OpenAI",
  weeklyHealth: [
    { day: 14, date: "2024年5月14日", heart: 73, sleep: 6.8, steps: 7620, calories: 1920, water: 6, score: 80, focus: "睡眠略短，步数不足" },
    { day: 15, date: "2024年5月15日", heart: 75, sleep: 7.1, steps: 8140, calories: 1870, water: 7, score: 84, focus: "饮水接近目标" },
    { day: 16, date: "2024年5月16日", heart: 72, sleep: 7.6, steps: 9360, calories: 2010, water: 8, score: 91, focus: "睡眠和补水达标" },
    { day: 17, date: "2024年5月17日", heart: 78, sleep: 6.5, steps: 6900, calories: 2140, water: 5, score: 76, focus: "心率偏高，活动不足" },
    { day: 18, date: "2024年5月18日", heart: 74, sleep: 7.3, steps: 8752, calories: 1842, water: 7, score: 88, focus: "整体平稳" },
    { day: 19, date: "2024年5月19日", heart: 71, sleep: 7.9, steps: 10120, calories: 1960, water: 8, score: 94, focus: "运动和睡眠表现优秀" },
    { day: 20, date: "2024年5月20日", heart: 72, sleep: 7.58, steps: 8752, calories: 1842, water: 7, score: 88, focus: "饮食控制良好，步数未满目标" }
  ],
  activityLog: []
};

const state = {
  view: "home",
  period: "day",
  selectedDay: 20,
  activeTab: "综合分析",
  reportDay: 20
};

const labels = { day: "日", week: "周", month: "月" };

function formatNumber(value) {
  return Number(value).toLocaleString("en-US");
}

function average(rows, key) {
  return rows.reduce((sum, row) => sum + row[key], 0) / rows.length;
}

function percent(actual, target) {
  return Math.round((actual / target) * 100);
}

function getWeeklyAverages() {
  return {
    heart: Math.round(average(data.weeklyHealth, "heart")),
    sleep: Number(average(data.weeklyHealth, "sleep").toFixed(1)),
    steps: Math.round(average(data.weeklyHealth, "steps")),
    calories: Math.round(average(data.weeklyHealth, "calories")),
    water: Number(average(data.weeklyHealth, "water").toFixed(1)),
    score: Math.round(average(data.weeklyHealth, "score"))
  };
}

function trendDirection(values) {
  const first = values[0];
  const last = values[values.length - 1];
  if (last - first > 3) return "上升";
  if (first - last > 3) return "下降";
  return "平稳";
}

function buildRuleAnalysis() {
  const avg = getWeeklyAverages();
  const sleepGap = Number((data.goals.sleep - avg.sleep).toFixed(1));
  const stepRate = percent(avg.steps, data.goals.steps);
  const waterGap = Number((data.goals.water - avg.water).toFixed(1));
  const risks = [];

  if (Math.abs(avg.heart - data.goals.heart) > 5) risks.push("平均心率和目标差距较大，需要关注休息、压力和运动强度。");
  if (sleepGap > 0.3) risks.push(`平均睡眠比目标少 ${sleepGap} 小时，建议提前入睡并减少睡前屏幕时间。`);
  if (stepRate < 90) risks.push(`平均步数仅完成目标 ${stepRate}%，建议把通勤或晚间散步固定下来。`);
  if (waterGap > 0.5) risks.push(`每日饮水平均少 ${waterGap} 杯，容易影响疲劳感和代谢状态。`);
  if (!risks.length) risks.push("本周主要指标都接近目标，当前节奏可以继续保持。");

  const scoreTrend = trendDirection(data.weeklyHealth.map((row) => row.score));
  const summary = `近七天综合评分均值为 ${avg.score} 分，趋势整体${scoreTrend}。规则引擎优先检查心率、睡眠、步数、热量和饮水五类数据，当前最需要优先优化的是 ${risks[0]}`;

  return { avg, risks, scoreTrend, summary };
}

function getReportByDay(day) {
  const row = data.weeklyHealth.find((item) => item.day === day);
  if (row) return row;

  const base = data.weeklyHealth[data.weeklyHealth.length - 1];
  const offset = day - base.day;
  return {
    day,
    date: `2024年5月${day}日`,
    heart: Math.max(66, base.heart + (offset % 4) - 1),
    sleep: Number(Math.max(6.2, base.sleep + (offset % 3) * 0.15).toFixed(1)),
    steps: Math.max(5200, base.steps + offset * 180),
    calories: Math.max(1600, base.calories + offset * 22),
    water: Math.max(5, Math.min(9, base.water + (offset % 2))),
    score: Math.max(72, Math.min(95, base.score + (offset % 5) - 2)),
    focus: "由历史均值推算的日常报告"
  };
}

function reportText(row) {
  const notes = [];
  if (row.heart > data.goals.heart + 5) notes.push("心率高于目标范围，建议降低高强度运动并观察压力情况。");
  else notes.push("心率处于可接受范围，心肺状态平稳。");

  if (row.sleep < data.goals.sleep) notes.push(`睡眠少于目标 ${Number((data.goals.sleep - row.sleep).toFixed(1))} 小时，需要优先补足休息。`);
  else notes.push("睡眠达到目标，恢复质量较好。");

  if (row.steps < data.goals.steps) notes.push(`步数完成 ${percent(row.steps, data.goals.steps)}%，建议增加一次 15-20 分钟步行。`);
  else notes.push("步数已达到目标，活动量表现优秀。");

  if (row.water < data.goals.water) notes.push("饮水未达标，可以把饮水提醒设置在上午和下午固定时段。");
  else notes.push("饮水达标，有助于维持代谢和精力。");

  return notes;
}

function monthDays() {
  return Array.from({ length: 31 }, (_, index) => index + 1);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function setView(view) {
  state.view = view;
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  render();
}

function periodButtons() {
  return `
    <div class="period" role="tablist" aria-label="统计周期">
      ${Object.entries(labels).map(([key, label]) => `<button type="button" class="${state.period === key ? "active" : ""}" data-period="${key}">${label}</button>`).join("")}
    </div>
  `;
}

function topbar() {
  return `
    <header class="topbar">
      <div>
        <h1>早上好，Herra <span aria-hidden="true">⌁</span></h1>
        <p>今天是充满能量的一天，继续保持健康的生活方式吧！</p>
      </div>
      <div class="toolbar">
        <button class="icon-button" type="button" data-action="notify" aria-label="查看提醒">♧</button>
        <button class="action" type="button" data-action="sync">数据同步</button>
      </div>
    </header>
  `;
}

function subhead(title) {
  return `
    <header class="subhead">
      <div class="page-title">
        <h1>${title}</h1>
        <p class="date-row"><button class="icon-button" type="button" data-action="prev-date" aria-label="上一天">‹</button>${data.date}<button class="icon-button" type="button" data-action="next-date" aria-label="下一天">›</button></p>
      </div>
      ${periodButtons()}
    </header>
  `;
}

function svgLineChart(values, color = "#ff746f", height = 80) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const w = 280;
  const h = height;
  const gap = w / (values.length - 1 || 1);
  const range = Math.max(max - min, 1);
  const points = values.map((value, index) => {
    const x = index * gap;
    const y = h - ((value - min) / range) * (h - 12) - 6;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" class="mini-chart" preserveAspectRatio="none"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function bigLineChart(values, color = "#ff746f") {
  const min = Math.min(...values, 40);
  const max = Math.max(...values, 160);
  const width = 720;
  const height = 260;
  const pad = { left: 46, right: 20, top: 20, bottom: 34 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const range = Math.max(max - min, 1);
  const points = values.map((value, index) => {
    const x = pad.left + (plotW / (values.length - 1 || 1)) * index;
    const y = pad.top + plotH - ((value - min) / range) * plotH;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const fill = `${pad.left},${height - pad.bottom} ${points.join(" ")} ${width - pad.right},${height - pad.bottom}`;
  const grid = [0, 1, 2, 3, 4].map((row) => {
    const y = pad.top + (plotH / 4) * row;
    const value = Math.round(max - ((max - min) / 4) * row);
    return `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}"/><text x="8" y="${y + 4}" class="axis-text">${value}</text>`;
  }).join("");
  const times = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"].map((time, index) => {
    const x = pad.left + (plotW / 6) * index;
    return `<text x="${x - 16}" y="${height - 8}" class="axis-text">${time}</text>`;
  }).join("");
  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <g class="chart-grid">${grid}</g>
      <polygon class="chart-fill" points="${fill}" fill="${color}"></polygon>
      <polyline class="chart-line" points="${points.join(" ")}" stroke="${color}"></polyline>
      ${times}
    </svg>
  `;
}

function miniBars(values, color = "var(--purple)") {
  const max = Math.max(...values, 1);
  return `<div class="mini-chart bar-mini">${values.map((value) => `<span style="height:${Math.max(18, (value / max) * 42)}px;background:${color}"></span>`).join("")}</div>`;
}

function metricCard(type, title, icon, value, sub, chart, status) {
  return `
    <button class="metric-card" type="button" data-view="${type}">
      <div class="metric-head"><span>${icon} ${title}</span>${status ? `<span class="status-pill">${status}</span>` : ""}</div>
      <div class="metric-value">${value}${sub ? `<small>${sub}</small>` : ""}</div>
      ${chart}
    </button>
  `;
}

function metricCards() {
  const m = data.metrics[state.period];
  return `
    <div class="metrics-grid">
      ${metricCard("heart", "心率", "♥", m.heart.value, "bpm", svgLineChart(m.heart.series, "#ff746f"), m.heart.status)}
      ${metricCard("sleep", "睡眠", "◔", `${m.sleep.hours}<small>小时</small> ${m.sleep.minutes}`, "分钟", miniBars(m.sleep.series, "#9a91ed"), m.sleep.status)}
      ${metricCard("steps", "步数", "⌘", formatNumber(m.steps.value), "步", progressBlock(m.steps.rate, "#8ba66b", `目标 ${formatNumber(m.steps.target)} 步`), "")}
      ${metricCard("food", "饮食", "♧", formatNumber(m.food.value), "kcal", progressBlock(m.food.rate, "#f2b866", `推荐摄入 ${formatNumber(m.food.target)} kcal`), "")}
    </div>
  `;
}

function progressBlock(rate, color, caption) {
  return `
    <p class="unit">${caption}</p>
    <div class="progress-track" style="--bar:${color};--value:${rate}%"><span></span></div>
    <div class="progress-value">${rate}%</div>
  `;
}

function home() {
  return `
    ${topbar()}
    ${metricCards()}
    <div class="section-title"><h2>今日概览</h2></div>
    <section class="home-overview">
      <article class="card">
        <div class="calendar-head"><span>健康日历</span><span>${data.date} ›</span></div>
        <div class="calendar-grid">
          ${["日", "一", "二", "三", "四", "五", "六"].map((d) => `<span>${d}</span>`).join("")}
          ${data.calendar.map((day) => `<button class="calendar-day ${day === state.selectedDay ? "active" : ""}" type="button" data-day="${day}">${day}</button>`).join("")}
        </div>
      </article>
      <article class="advice-panel">
        <h3>今日建议</h3>
        <p>你的身体状态很棒，继续保持规律作息和均衡饮食，适当增加远距离步行和伸展活动。</p>
        <ul class="check-list">
          <li>保持每日 7-8 小时睡眠</li>
          <li>多喝水，今日目标 8 杯</li>
          <li>完成 30 分钟中等强度运动</li>
        </ul>
        <div class="still-life" aria-hidden="true"><span class="twig"></span></div>
      </article>
    </section>
    <section class="analysis-banner">
      <div>
        <h3>AI 健康分析</h3>
        <p>基于你的数据，AI 为你生成了专属健康分析报告。</p>
      </div>
      <button class="action secondary" type="button" data-view="ai">查看分析报告</button>
    </section>
  `;
}

function heart() {
  const m = data.metrics[state.period].heart;
  return `
    ${subhead("心率监测")}
    <section class="dashboard-grid">
      <article class="chart-panel">
        <h3><span style="color:var(--red)">♥</span> ${m.value} <span class="unit">bpm</span> <span class="status-pill">${m.status}</span></h3>
        ${bigLineChart(m.series, "#ff746f")}
        <div class="stat-row">
          <div class="stat-box"><small>静息心率</small><strong>58</strong> <span class="unit">bpm</span></div>
          <div class="stat-box"><small>最高心率</small><strong>112</strong> <span class="unit">bpm</span></div>
          <div class="stat-box"><small>最低心率</small><strong>48</strong> <span class="unit">bpm</span></div>
        </div>
      </article>
      <article class="chart-panel">
        <h3>心率区间</h3>
        <div class="donut-wrap">
          <div>${data.heartZones.map((zone) => `<div class="zone-row"><span class="dot" style="--c:${zone[3]}"></span><span>${zone[0]}</span><span>${zone[1]}</span><strong>${zone[2]}</strong></div>`).join("")}</div>
          <div class="donut" style="--p:62%"><div>2小时15分钟<small>舒适</small></div></div>
        </div>
      </article>
    </section>
  `;
}

function sleep() {
  const m = data.metrics[state.period].sleep;
  const stageHeight = { awake: 100, light: 82, deep: 58, rem: 72 };
  return `
    ${subhead("睡眠记录")}
    <section class="dashboard-grid">
      <article class="chart-panel">
        <h3>${m.hours}<span class="unit">小时</span> ${m.minutes}<span class="unit">分钟</span> <span class="status-pill">${m.status}</span></h3>
        <div class="sleep-timeline">
          ${data.sleep.stages.map((stage) => `<span class="sleep-bar ${stage}" style="height:${stageHeight[stage]}%"></span>`).join("")}
        </div>
        <div class="stat-row">
          <div class="stat-box"><small>入睡时间</small><strong>${data.sleep.start}</strong></div>
          <div class="stat-box"><small>醒来时间</small><strong>${data.sleep.end}</strong></div>
          <div class="stat-box"><small>深睡时长</small><strong>${data.sleep.deep}</strong></div>
        </div>
      </article>
      <article class="advice-panel">
        <h3>睡眠分析</h3>
        <p>昨晚你的深度睡眠充足，睡眠质量良好，继续保持规律作息。</p>
        <ul class="check-list">
          <li>睡前避免使用电子设备</li>
          <li>保持卧室安静和暗环境</li>
          <li>尝试睡前冥想或深呼吸放松身心</li>
        </ul>
        <div class="still-life" aria-hidden="true"><span class="twig"></span></div>
      </article>
    </section>
  `;
}

function steps() {
  const m = data.metrics[state.period].steps;
  const max = Math.max(...m.series, 1);
  return `
    ${subhead("步数统计")}
    <section class="dashboard-grid">
      <article class="chart-panel">
        <h3>${formatNumber(m.value)} <span class="unit">步</span></h3>
        <p class="unit">目标 ${formatNumber(m.target)} 步</p>
        <div class="bar-chart">
          ${m.series.map((value) => `<span class="step-bar" style="height:${Math.max(4, (value / max) * 100)}%"></span>`).join("")}
        </div>
        <div class="stat-row">
          <div class="stat-box"><small>距离</small><strong>6.3</strong> <span class="unit">公里</span></div>
          <div class="stat-box"><small>消耗</small><strong>362</strong> <span class="unit">kcal</span></div>
          <div class="stat-box"><small>运动时长</small><strong>1小时28分钟</strong></div>
        </div>
      </article>
      <article class="chart-panel">
        <h3>步数排行榜</h3>
        <div class="summary-row"><span>1. Herra</span><strong>8,752 步</strong></div>
        <div class="summary-row"><span>2. 小鹿</span><strong>7,800 步</strong></div>
        <div class="summary-row"><span>3. 星晨</span><strong>6,543 步</strong></div>
        <div class="still-life" aria-hidden="true"><span class="twig"></span></div>
      </article>
    </section>
  `;
}

function food() {
  const m = data.metrics[state.period].food;
  return `
    ${subhead("饮食记录")}
    <section class="chart-panel">
      <div class="food-chart">
        <div>
          <h3>今日摄入</h3>
          <div class="metric-value">${formatNumber(m.value)}<small>kcal</small></div>
          <p class="unit">推荐摄入 ${formatNumber(m.target)} kcal</p>
        </div>
        <div class="donut-wrap">
          <div class="donut" style="--p:${m.rate}%"><div>${m.rate}%<small>已完成</small></div></div>
          <div>
            <div class="nutrition-row"><span>碳水化合物</span><strong>45%</strong></div>
            <div class="nutrition-row"><span>蛋白质</span><strong>25%</strong></div>
            <div class="nutrition-row"><span>脂肪</span><strong>30%</strong></div>
          </div>
        </div>
      </div>
    </section>
    <section class="meal-grid" style="margin-top:18px">
      ${Object.entries(data.meals).map(([meal, info]) => `
        <article class="meal-panel">
          <h3><span>${meal}</span><span class="unit">${info.total} kcal</span></h3>
          <ul class="meal-list">
            ${info.items.map(([icon, name, kcal]) => `<li class="meal-item"><span class="food-icon">${icon}</span><span>${name}</span><strong>${kcal}</strong></li>`).join("")}
          </ul>
        </article>
      `).join("")}
    </section>
    <button class="action secondary wide-action" type="button" data-action="add-meal">添加饮食记录</button>
  `;
}

function radarChart(items) {
  const cx = 180;
  const cy = 130;
  const radius = 92;
  const sides = items.length;
  const point = (index, value = 100) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / sides;
    const r = radius * (value / 100);
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  };
  const rings = [0.25, 0.5, 0.75, 1].map((scale) => {
    const pts = items.map((_, index) => point(index, scale * 100).join(",")).join(" ");
    return `<polygon points="${pts}" fill="none" stroke="#dfe7d6" stroke-width="1"></polygon>`;
  }).join("");
  const spokes = items.map((_, index) => {
    const [x, y] = point(index);
    return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e5e8de"></line>`;
  }).join("");
  const values = items.map((item, index) => point(index, item[1]).join(",")).join(" ");
  const labelsSvg = items.map((item, index) => {
    const [x, y] = point(index, 118);
    return `<text x="${x}" y="${y}" text-anchor="middle" class="axis-text">${item[0]} ${item[1]}</text>`;
  }).join("");
  return `
    <svg class="radar" viewBox="0 0 360 260">
      ${rings}
      ${spokes}
      <polygon points="${values}" fill="rgba(139,166,107,0.22)" stroke="#8ba66b" stroke-width="2"></polygon>
      ${items.map((item, index) => {
        const [x, y] = point(index, item[1]);
        return `<circle cx="${x}" cy="${y}" r="3" fill="#7f9b65"></circle>`;
      }).join("")}
      ${labelsSvg}
    </svg>
  `;
}

function weeklyLineChart(key, color, unit = "") {
  const rows = data.weeklyHealth;
  const values = rows.map((row) => row[key]);
  const min = Math.min(...values) * 0.92;
  const max = Math.max(...values) * 1.06;
  const width = 640;
  const height = 220;
  const pad = { left: 38, right: 18, top: 18, bottom: 34 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const points = values.map((value, index) => {
    const x = pad.left + (plotW / (values.length - 1)) * index;
    const y = pad.top + plotH - ((value - min) / (max - min || 1)) * plotH;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const labelsSvg = rows.map((row, index) => {
    const x = pad.left + (plotW / (rows.length - 1)) * index;
    return `<text x="${x - 10}" y="${height - 8}" class="axis-text">5/${row.day}</text>`;
  }).join("");
  const dots = points.map((point, index) => {
    const [x, y] = point.split(",");
    return `<circle cx="${x}" cy="${y}" r="3.5" fill="${color}"></circle><text x="${Number(x) - 10}" y="${Number(y) - 10}" class="axis-text">${values[index]}${unit}</text>`;
  }).join("");
  return `
    <svg class="chart-svg compact-chart" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <line x1="${pad.left}" y1="${height - pad.bottom}" x2="${width - pad.right}" y2="${height - pad.bottom}" stroke="#e8e5dd"></line>
      <polyline class="chart-line" points="${points.join(" ")}" stroke="${color}"></polyline>
      ${dots}
      ${labelsSvg}
    </svg>
  `;
}

function aiComprehensive() {
  const analysis = buildRuleAnalysis();
  return `
    <section class="ai-grid">
      <article class="chart-panel score-card">
        <div>
          <h3>综合健康评分</h3>
          <div class="score-big">${analysis.avg.score}<small>分</small></div>
          <span class="status-pill">规则生成</span>
          <p>${analysis.summary}</p>
        </div>
        ${radarChart(data.ai.radar)}
      </article>
      <article class="chart-panel">
        <h3>本周数据摘要</h3>
        <div class="summary-row"><span>♡ 平均心率</span><strong>${analysis.avg.heart} bpm</strong></div>
        <div class="summary-row"><span>◔ 平均睡眠</span><strong>${analysis.avg.sleep} 小时</strong></div>
        <div class="summary-row"><span>⌘ 平均步数</span><strong>${formatNumber(analysis.avg.steps)} 步</strong></div>
        <div class="summary-row"><span>♧ 平均热量</span><strong>${formatNumber(analysis.avg.calories)} kcal</strong></div>
        <div class="summary-row"><span>◌ 平均饮水</span><strong>${analysis.avg.water} 杯</strong></div>
      </article>
    </section>
    <section class="recommendations">
      <div class="section-title"><h2>固定规则结论</h2></div>
      <div class="suggestion-grid">
        ${analysis.risks.map((copy, index) => `<article class="suggestion-card"><h3>结论 ${index + 1}</h3><p>${copy}</p></article>`).join("")}
      </div>
    </section>
  `;
}

function aiTrend() {
  const analysis = buildRuleAnalysis();
  const scoreTrend = trendDirection(data.weeklyHealth.map((row) => row.score));
  const sleepTrend = trendDirection(data.weeklyHealth.map((row) => row.sleep * 10));
  const stepTrend = trendDirection(data.weeklyHealth.map((row) => row.steps / 100));
  return `
    <section class="dashboard-grid">
      <article class="chart-panel">
        <h3>近七天健康评分趋势</h3>
        ${weeklyLineChart("score", "#8ba66b", "分")}
        <p>近七天评分${scoreTrend}，平均 ${analysis.avg.score} 分。评分逻辑固定参考心率偏离、睡眠达标、步数达标、热量接近目标和饮水情况。</p>
      </article>
      <article class="chart-panel">
        <h3>趋势规则分析</h3>
        <div class="summary-row"><span>睡眠趋势</span><strong>${sleepTrend}</strong></div>
        <div class="summary-row"><span>步数趋势</span><strong>${stepTrend}</strong></div>
        <div class="summary-row"><span>最佳日期</span><strong>${data.weeklyHealth.reduce((best, row) => row.score > best.score ? row : best).date}</strong></div>
        <div class="summary-row"><span>关注日期</span><strong>${data.weeklyHealth.reduce((low, row) => row.score < low.score ? row : low).date}</strong></div>
        <p>如果连续两天评分低于 80 分，系统会优先提示睡眠、饮水和步数目标；如果心率高于目标 5 bpm 以上，会提示降低运动强度并观察压力。</p>
      </article>
    </section>
    <section class="trend-days">
      ${data.weeklyHealth.map((row) => `<article class="report-card"><h3>${row.date}</h3><div class="score-line"><strong>${row.score} 分</strong><span>${row.focus}</span></div><p>${reportText(row)[0]}</p></article>`).join("")}
    </section>
  `;
}

function aiCompare() {
  const avg = getWeeklyAverages();
  const rows = [
    ["平均心率", `${avg.heart} bpm`, `${data.goals.heart} bpm`, Math.max(0, 100 - Math.abs(avg.heart - data.goals.heart) * 8)],
    ["平均睡眠", `${avg.sleep} 小时`, `${data.goals.sleep} 小时`, percent(avg.sleep, data.goals.sleep)],
    ["平均步数", `${formatNumber(avg.steps)} 步`, `${formatNumber(data.goals.steps)} 步`, percent(avg.steps, data.goals.steps)],
    ["平均热量", `${formatNumber(avg.calories)} kcal`, `${formatNumber(data.goals.calories)} kcal`, Math.max(0, 100 - Math.abs(avg.calories - data.goals.calories) / 8)],
    ["平均饮水", `${avg.water} 杯`, `${data.goals.water} 杯`, percent(avg.water, data.goals.water)]
  ];
  return `
    <section class="dashboard-grid">
      <article class="chart-panel">
        <h3>实际数据 vs 目标数据</h3>
        <div class="compare-table">
          <div class="compare-head"><span>指标</span><span>本周实际</span><span>个人目标</span><span>达成</span></div>
          ${rows.map(([label, actual, target, rate]) => `
            <div class="compare-row">
              <span>${label}</span><strong>${actual}</strong><span>${target}</span>
              <div class="progress-track" style="--bar:${rate >= 90 ? "#8ba66b" : "#f2b866"};--value:${Math.min(100, Math.round(rate))}%"><span></span></div>
            </div>
          `).join("")}
        </div>
      </article>
      <article class="chart-panel">
        <h3>对比规则结论</h3>
        <p>对比分析只使用当前设置中心的目标值。达成率低于 90% 的指标会进入优先建议，热量使用“越接近目标越好”的规则，心率使用“偏离目标越少越好”的规则。</p>
        ${buildRuleAnalysis().risks.map((item) => `<div class="summary-row"><span>${item}</span><strong>关注</strong></div>`).join("")}
      </article>
    </section>
  `;
}

function aiPlan() {
  const analysis = buildRuleAnalysis();
  const plans = [
    ["今天", "睡前 30 分钟减少屏幕使用；若步数低于目标，晚饭后补 15 分钟步行。"],
    ["明天", "上午完成 3 杯饮水，午后安排一次 10 分钟拉伸，避免连续久坐。"],
    ["本周", "至少 3 天完成 9000 步以上，保持热量摄入接近目标，不在深夜加餐。"],
    ["AI 接入", `${data.selectedApi} 将读取前端历史数据和目标配置，按固定规则生成重点事项；当前演示版不会调用真实后端。`]
  ];
  return `
    <section class="analysis-banner">
      <div>
        <h3>${data.selectedApi} 分析结果</h3>
        <p>${analysis.summary}</p>
      </div>
      <button class="action secondary" type="button" data-view="settings">配置 API</button>
    </section>
    <section class="suggestion-grid recommendations">
      ${plans.map(([title, copy]) => `<article class="suggestion-card"><h3>${title}</h3><p>${copy}</p></article>`).join("")}
    </section>
  `;
}

function ai() {
  const tabViews = {
    综合分析: aiComprehensive,
    趋势分析: aiTrend,
    对比分析: aiCompare,
    建议计划: aiPlan
  };
  return `
    ${subhead("AI 健康分析")}
    <div class="tabs">
      ${["综合分析", "趋势分析", "对比分析", "建议计划"].map((tab) => `<button type="button" class="${state.activeTab === tab ? "active" : ""}" data-tab="${tab}">${tab}</button>`).join("")}
    </div>
    ${tabViews[state.activeTab]()}
  `;
}

function report() {
  const row = getReportByDay(state.reportDay);
  const notes = reportText(row);
  return `
    <header class="subhead">
      <div class="page-title">
        <h1>报告中心</h1>
        <p>点击日期表查看每天的历史健康报告详情</p>
      </div>
      <button class="action secondary" type="button" data-action="export-report">导出当前报告</button>
    </header>
    <section class="dashboard-grid">
      <article class="card">
        <div class="calendar-head"><span>2024年5月</span><span>${row.date}</span></div>
        <div class="calendar-grid report-calendar">
          ${["日", "一", "二", "三", "四", "五", "六"].map((d) => `<span>${d}</span>`).join("")}
          ${monthDays().map((day) => `<button class="calendar-day ${day === state.reportDay ? "active" : ""}" type="button" data-report-day="${day}">${day}</button>`).join("")}
        </div>
      </article>
      <article class="chart-panel">
        <h3>${row.date} 健康报告</h3>
        <div class="report-score">
          <div class="score-big">${row.score}<small>分</small></div>
          <p>${row.focus}</p>
        </div>
        <div class="stat-row">
          <div class="stat-box"><small>心率</small><strong>${row.heart}</strong> <span class="unit">bpm</span></div>
          <div class="stat-box"><small>睡眠</small><strong>${row.sleep}</strong> <span class="unit">小时</span></div>
          <div class="stat-box"><small>步数</small><strong>${formatNumber(row.steps)}</strong> <span class="unit">步</span></div>
        </div>
        <div class="stat-row">
          <div class="stat-box"><small>热量</small><strong>${formatNumber(row.calories)}</strong> <span class="unit">kcal</span></div>
          <div class="stat-box"><small>饮水</small><strong>${row.water}</strong> <span class="unit">杯</span></div>
          <div class="stat-box"><small>AI 来源</small><strong>${data.selectedApi}</strong></div>
        </div>
        <ul class="check-list report-notes">
          ${notes.map((note) => `<li>${note}</li>`).join("")}
        </ul>
      </article>
    </section>
  `;
}

function settings() {
  return `
    <header class="subhead">
      <div class="page-title">
        <h1>设置中心</h1>
        <p>设置个人健康目标，以及 AI 健康分析接入的 API 种类</p>
      </div>
      <button class="action" type="button" data-action="save-settings">保存设置</button>
    </header>
    <section class="settings-grid">
      <article class="chart-panel">
        <h3>个人目标</h3>
        <div class="settings-form">
          <label>目标心率 <input id="goalHeart" type="number" min="45" max="120" value="${data.goals.heart}" /> <span>bpm</span></label>
          <label>目标睡眠 <input id="goalSleep" type="number" min="4" max="12" step="0.1" value="${data.goals.sleep}" /> <span>小时</span></label>
          <label>目标步数 <input id="goalSteps" type="number" min="1000" max="30000" step="100" value="${data.goals.steps}" /> <span>步</span></label>
          <label>目标热量 <input id="goalCalories" type="number" min="1000" max="5000" step="50" value="${data.goals.calories}" /> <span>kcal</span></label>
          <label>目标饮水 <input id="goalWater" type="number" min="3" max="15" step="0.5" value="${data.goals.water}" /> <span>杯</span></label>
        </div>
      </article>
      <article class="chart-panel">
        <h3>AI 健康分析 API</h3>
        <div class="settings-form">
          <label>接入类型
            <select id="apiProvider">
              ${data.aiProviders.map((provider) => `<option value="${provider}" ${provider === data.selectedApi ? "selected" : ""}>${provider}</option>`).join("")}
            </select>
          </label>
        </div>
        <p>设置会保存在当前前端运行状态中。综合分析、趋势分析、对比分析和建议计划会读取这里的目标配置；API 类型会显示在建议计划和历史报告中。</p>
        <div class="summary-row"><span>当前 API</span><strong>${data.selectedApi}</strong></div>
        <div class="summary-row"><span>分析逻辑</span><strong>历史数据 + 固定规则</strong></div>
      </article>
    </section>
  `;
}

function placeholder(title) {
  return `
    <section class="placeholder card">
      <div>
        <h1>${title}</h1>
        <p>该模块已接入前端路由，可按后续需求继续扩展表单和数据面板。</p>
      </div>
    </section>
  `;
}

function render() {
  const views = {
    home,
    heart,
    sleep,
    steps,
    food,
    ai,
    report,
    settings
  };
  app.innerHTML = views[state.view]();
  bindDynamicEvents();
}

function bindDynamicEvents() {
  app.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  app.querySelectorAll("[data-period]").forEach((button) => {
    button.addEventListener("click", () => {
      state.period = button.dataset.period;
      showToast(`已切换为${labels[state.period]}视图`);
      render();
    });
  });

  app.querySelectorAll("[data-day]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedDay = Number(button.dataset.day);
      data.activityLog.push({ type: "select-day", day: state.selectedDay, time: new Date().toLocaleTimeString() });
      showToast(`已选择 5 月 ${state.selectedDay} 日的数据`);
      render();
    });
  });

  app.querySelectorAll("[data-report-day]").forEach((button) => {
    button.addEventListener("click", () => {
      state.reportDay = Number(button.dataset.reportDay);
      data.activityLog.push({ type: "report-day", day: state.reportDay, time: new Date().toLocaleTimeString() });
      showToast(`已打开 5 月 ${state.reportDay} 日健康报告`);
      render();
    });
  });

  app.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeTab = button.dataset.tab;
      data.activityLog.push({ type: "ai-tab", tab: state.activeTab, time: new Date().toLocaleTimeString() });
      showToast(`正在查看${state.activeTab}`);
      render();
    });
  });
}

document.querySelectorAll(".nav-item, .brand").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    setView(item.dataset.view);
  });
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "sync") {
    const syncedAt = new Date().toLocaleTimeString();
    data.activityLog.push({ type: "sync", time: syncedAt });
    showToast(`数据已同步，记录时间 ${syncedAt}`);
  }

  if (action === "notify") {
    showToast("今日还有 1 项饮水目标待完成");
  }

  if (action === "prev-date" || action === "next-date") {
    showToast(action === "prev-date" ? "已加载前一天趋势数据" : "已加载后一天趋势数据");
  }

  if (action === "add-meal") {
    const item = ["🍎", "苹果", "86 kcal"];
    data.meals.加餐.items.push(item);
    data.meals.加餐.total += 86;
    data.metrics.day.food.value += 86;
    data.metrics.day.food.rate = Math.min(100, Math.round((data.metrics.day.food.value / data.metrics.day.food.target) * 100));
    data.activityLog.push({ type: "add-meal", item: item[1], kcal: 86, time: new Date().toLocaleTimeString() });
    showToast("已添加苹果 86 kcal，数据保存在前端状态中");
    render();
  }

  if (action === "save-settings") {
    const nextGoals = {
      heart: Number(document.querySelector("#goalHeart")?.value || data.goals.heart),
      sleep: Number(document.querySelector("#goalSleep")?.value || data.goals.sleep),
      steps: Number(document.querySelector("#goalSteps")?.value || data.goals.steps),
      calories: Number(document.querySelector("#goalCalories")?.value || data.goals.calories),
      water: Number(document.querySelector("#goalWater")?.value || data.goals.water)
    };
    data.goals = nextGoals;
    data.selectedApi = document.querySelector("#apiProvider")?.value || data.selectedApi;
    data.metrics.day.steps.target = data.goals.steps;
    data.metrics.day.steps.rate = Math.min(100, Math.round((data.metrics.day.steps.value / data.goals.steps) * 100));
    data.metrics.day.food.target = data.goals.calories;
    data.metrics.day.food.rate = Math.min(100, Math.round((data.metrics.day.food.value / data.goals.calories) * 100));
    data.activityLog.push({ type: "save-settings", goals: { ...data.goals }, api: data.selectedApi, time: new Date().toLocaleTimeString() });
    showToast("目标和 AI API 类型已保存到前端状态");
    render();
  }

  if (action === "export-report") {
    const row = getReportByDay(state.reportDay);
    data.activityLog.push({ type: "export-report", day: state.reportDay, time: new Date().toLocaleTimeString() });
    showToast(`${row.date} 报告已生成前端导出记录`);
  }
});

document.querySelector("#profileButton").addEventListener("click", () => {
  showToast(`当前用户 ${data.user}，本次操作记录 ${data.activityLog.length} 条`);
});

const style = document.createElement("style");
style.textContent = `
  .bar-mini {
    display: grid;
    grid-template-columns: repeat(18, 1fr);
    align-items: end;
    gap: 4px;
  }
  .bar-mini span {
    display: block;
    border-radius: 4px 4px 0 0;
    opacity: 0.72;
  }
`;
document.head.appendChild(style);

render();
