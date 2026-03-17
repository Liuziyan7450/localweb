function average(list) {
  if (!list.length) return 0;
  return +(list.reduce((sum, item) => sum + item.score, 0) / list.length).toFixed(1);
}

function dimensionScoreMap() {
  const result = {};
  Object.values(mapping).forEach((dims) => {
    Object.entries(dims).forEach(([dimName, ids]) => {
      const records = evaluationRecords.filter((r) => ids.includes(r.id));
      result[dimName] = average(records);
    });
  });
  return result;
}

const dimScores = dimensionScoreMap();
const allDimensions = Object.keys(dimScores);

function renderTopStats() {
  const container = document.getElementById('statsGrid');
  topStats.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = `
      <div class="stat-label">${item.label}</div>
      <div class="stat-value">${item.value}${item.unit}</div>
    `;
    container.appendChild(card);
  });
}

function renderStudentInfo() {
  const fields = {
    学号: studentProfile.studentId,
    姓名: studentProfile.name,
    年级: studentProfile.grade,
    班级: studentProfile.className,
    专业: studentProfile.major,
    培养层次: studentProfile.level,
    性别: studentProfile.gender,
    民族: studentProfile.nation,
    联系电话: studentProfile.phone,
    当前状态: studentProfile.status
  };

  const list = document.getElementById('studentInfoList');
  list.innerHTML = Object.entries(fields)
    .map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`)
    .join('');
}

function renderTable(records = evaluationRecords) {
  const body = document.querySelector('#dataTable tbody');
  body.innerHTML = records
    .map((item) => `
      <tr>
        <td>${item.id}</td>
        <td>${item.pointName}</td>
        <td>${item.module}</td>
        <td>${item.dimension}</td>
        <td>${item.date}</td>
        <td>${item.score}</td>
        <td>${item.remark || '-'}</td>
      </tr>
    `)
    .join('');
}

function makeBarChart(el, labels, values, color) {
  const chart = echarts.init(document.getElementById(el));
  chart.setOption({
    animationDuration: 1200,
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: labels, axisLabel: { color: '#2e567c', interval: 0, fontSize: 11 } },
    yAxis: { type: 'value', max: 100, axisLabel: { color: '#2e567c' } },
    grid: { left: 32, right: 10, top: 20, bottom: 32 },
    series: [{
      type: 'bar',
      data: values,
      itemStyle: { color, borderRadius: [6, 6, 0, 0] },
      barWidth: '46%'
    }]
  });
  return chart;
}

function renderRadar() {
  const chart = echarts.init(document.getElementById('radarChart'));
  chart.setOption({
    animationDuration: 1400,
    tooltip: { trigger: 'item' },
    radar: {
      indicator: allDimensions.map((name) => ({ name, max: 100 })),
      axisName: { color: '#1e4a79', fontSize: 13 },
      splitArea: { areaStyle: { color: ['rgba(96,166,255,0.08)', 'rgba(96,166,255,0.16)'] } }
    },
    series: [{
      type: 'radar',
      data: [{
        value: allDimensions.map((k) => dimScores[k]),
        name: studentProfile.name,
        areaStyle: { color: 'rgba(44,217,181,0.25)' },
        lineStyle: { color: '#1aa8ff', width: 2 },
        itemStyle: { color: '#2cd9b5' }
      }]
    }]
  });

  chart.on('mouseover', (params) => {
    if (params.name && dimScores[params.name] !== undefined) {
      const linked = evaluationRecords.filter((row) => row.dimension === params.name);
      renderTable(linked);
    }
  });

  chart.on('globalout', () => renderTable(evaluationRecords));
}

function renderModules() {
  const wrap = document.getElementById('moduleCards');

  Object.entries(mapping).forEach(([moduleName, dims], idx) => {
    const card = document.createElement('div');
    card.className = 'module-card';
    card.innerHTML = `
      <h4>${moduleName}</h4>
      <div class="module-chart" id="module-dim-${idx}"></div>
      <div class="module-chart" id="module-point-${idx}"></div>
    `;
    wrap.appendChild(card);

    const dimLabels = Object.keys(dims);
    const dimValues = dimLabels.map((d) => average(evaluationRecords.filter((row) => row.dimension === d)));
    const pointIds = Object.values(dims).flat();
    const pointLabels = pointIds.map((id) => `P${id}`);
    const pointValues = pointIds.map((id) => {
      const row = evaluationRecords.find((r) => r.id === id);
      return row ? row.score : 0;
    });

    const dimChart = makeBarChart(`module-dim-${idx}`, dimLabels, dimValues, '#33a7ff');
    const pointChart = makeBarChart(`module-point-${idx}`, pointLabels, pointValues, '#2cd9b5');

    pointChart.on('click', (params) => {
      const pointId = Number(params.name.replace('P', ''));
      const one = evaluationRecords.filter((r) => r.id === pointId);
      renderTable(one);
    });

    dimChart.on('click', (params) => {
      const rows = evaluationRecords.filter((r) => r.dimension === params.name);
      renderTable(rows);
    });
  });
}

function renderSideCharts() {
  const wenxunDims = Object.keys(mapping['文训铸魂']);
  const wuxunDims = Object.keys(mapping['武训立身']);
  makeBarChart('leftOverviewChart', wenxunDims, wenxunDims.map((d) => dimScores[d]), '#5be9ff');
  makeBarChart('leftBottomChart', wuxunDims, wuxunDims.map((d) => dimScores[d]), '#2cd9b5');
}

renderTopStats();
renderStudentInfo();
renderTable();
renderRadar();
renderModules();
renderSideCharts();
window.addEventListener('resize', () => location.reload());
