'use strict';
// Code walk: tap a line of Run_D.py to see what it does.
document.querySelectorAll('.codewalk').forEach(panel => {
  const lines = [...panel.querySelectorAll('ol button')];
  const text = panel.querySelector('.explain');
  lines.forEach(line => line.onclick = () => {
    lines.forEach(other => other.setAttribute('aria-pressed', String(other === line)));
    text.textContent = line.dataset.explain;
  });
});

// Tree rings: one dot per logged run, one ring per Saturday, oldest in the center (data in runs.js).
{
  const svg = document.querySelector('#ring-chart');
  const pick = document.querySelector('#ring-pick');
  const out = document.querySelector('#ring-out');
  const count = document.querySelector('#ring-count');
  const names = ['Other runs and tests', 'Missions 4 + 5', 'Missions 8 + 9', 'Mission 3'];
  const add = (tag, attrs, parent = svg) => {
    const node = document.createElementNS(svg.namespaceURI, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    parent.append(node);
    return node;
  };
  const disk = add('g', {}), labels = [], runs = [];
  let r = 118;
  Object.entries(RUNS).forEach(([date, list], ring) => {
    const rows = [];
    for (let room = 0; room < list.length; r += 18) {
      const n = Math.floor((2 * Math.PI - 56 / r) * r / 19);
      rows.push([r, n]);
      room += n;
    }
    const total = rows.reduce((sum, row) => sum + row[1], 0);
    let used = 0;
    rows.forEach(([radius, room], i) => {
      const n = i === rows.length - 1 ? list.length - used : Math.round(list.length * room / total);
      const gap = 28 / radius;
      for (let k = 0; k < n; k++) {
        const a = -Math.PI / 2 + gap + (2 * Math.PI - 2 * gap) * (k + .5) / n;
        runs.push({date, data: list[used + k], x: radius * Math.cos(a), y: radius * Math.sin(a)});
      }
      used += n;
    });
    labels.push([ring + 1, (rows[0][0] + rows[rows.length - 1][0]) / 2, r - 3]);
    r += 10;
  });
  const wobble = radius => 'M' + Array.from({length: 120}, (_, i) => {
    const a = i * Math.PI / 60, d = radius * (1 + .008 * Math.sin(3 * a + 1) + .005 * Math.sin(7 * a));
    return (d * Math.cos(a)).toFixed(1) + ' ' + (d * Math.sin(a)).toFixed(1);
  }).join('L') + 'Z';
  add('path', {d: wobble(r + 12), fill: '#160b08'}, disk);
  labels.slice().reverse().forEach(([ring, , edge]) =>
    add('path', {d: wobble(edge), fill: ring % 2 ? '#4f2010' : '#5e2912', stroke: '#2a0f08', 'stroke-width': 3}, disk));
  add('circle', {r: 98, fill: '#3a160c'}, disk);
  [['880', 14, 74], ['runs', 46, 25]].forEach(([text, y, size]) =>
    add('text', {y, 'text-anchor': 'middle', 'font-size': size, 'font-weight': 700, fill: '#FFF3DC'}, disk).textContent = text);
  labels.forEach(([ring, y]) => {
    add('circle', {cy: -y, r: 14, fill: '#FFF3DC'}, disk);
    add('text', {y: -y + 7, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: '#3a160c'}, disk).textContent = ring;
  });
  const size = r + 20;
  svg.setAttribute('viewBox', [-size, -size, 2 * size, 2 * size].join(' '));
  const level = e => e === null ? 3 : Math.abs(e) <= 1 ? 0 : Math.abs(e) <= 2.5 ? 1 : 2;
  runs.forEach(run => {
    const g = level(run.data[2]);
    run.dot = add('circle', {cx: run.x.toFixed(1), cy: run.y.toFixed(1), r: g === 2 ? 9 : 6.5,
      fill: ['#9BE08F', '#FFC247', '#ff4b2b', 'none'][g], stroke: g === 3 ? '#c9a583' : '#1a0c08', 'stroke-width': 1.5});
  });
  const mark = add('circle', {r: 14, fill: 'none', stroke: '#fff', 'stroke-width': 4});
  function inspect() {
    const run = runs[pick.valueAsNumber - 1], [minute, group, error] = run.data;
    const [, month, day] = run.date.split('-').map(Number);
    const time = ((Math.floor(minute / 60) + 11) % 12 + 1) + ':' + String(minute % 60).padStart(2, '0') + (minute < 720 ? ' am' : ' pm');
    const result = error === null ? 'no reading' : error === 0 ? '0° off' : Math.abs(error) + '° ' + (error > 0 ? 'right' : 'left');
    out.value = ['', 'Oct', 'Nov', 'Dec'][month - 9] + ' ' + day + ', ' + time + ' · ' + names[group] + ' · ' + result;
    pick.setAttribute('aria-valuetext', out.value);
    mark.setAttribute('cx', run.x);
    mark.setAttribute('cy', run.y);
  }
  pick.oninput = inspect;
  svg.onclick = event => {
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let best = 0, near = Infinity;
    runs.forEach((run, i) => {
      const d = (run.x - p.x) ** 2 + (run.y - p.y) ** 2;
      if (d < near && !run.dot.classList.contains('dim')) { near = d; best = i; }
    });
    pick.value = best + 1;
    inspect();
  };
  const filters = [...document.querySelectorAll('.filters button')];
  function filter(button) {
    const g = button.dataset.g;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const shown = runs.filter(run => {
      const on = g === 'all' || run.data[1] === Number(g);
      run.dot.classList.toggle('dim', !on);
      return on;
    });
    count.textContent = shown.length + ' runs · ' + shown.filter(run => level(run.data[2]) === 2).length + ' scars';
    if (!shown.includes(runs[pick.valueAsNumber - 1])) pick.value = runs.indexOf(shown[0]) + 1;
    inspect();
  }
  filters.forEach(b => b.onclick = () => filter(b));
  filter(filters[0]);
}

// Real photos or 3D models on the attachment cards, and the build picker.
document.querySelectorAll('.switch button').forEach(b => b.onclick = () => {
  const view = b.closest('.branchview');
  view.querySelectorAll('.switch button').forEach(x => x.setAttribute('aria-pressed', x === b));
  view.querySelectorAll('.branchcards img').forEach(i => i.hidden = i.classList.contains('render') !== (b.dataset.view === 'robot'));
});
document.querySelectorAll('.picks button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.picks button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.build').forEach(d => d.hidden = d.id !== 'build-' + b.dataset.build);
});
