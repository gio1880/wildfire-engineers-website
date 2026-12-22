'use strict';

const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const slides = [...document.querySelectorAll('article[data-part]')];
const chapterLinks = [...document.querySelectorAll('.chapters a')];
const photos = [...document.querySelectorAll('.photos img')];
const viewer = document.querySelector('#viewer');
const stage = document.querySelector('#stage');
const select = viewer.querySelector('select');
const previous = viewer.querySelector('#previous');
const next = viewer.querySelector('#next');
const exit = viewer.querySelector('#exit');
const expand = viewer.querySelector('#expand');
const position = viewer.querySelector('#position');
let items, index, placeholder, active;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function updateChapter() {
  if (viewer.open) return;
  const current = slides.filter(s => s.getBoundingClientRect().top < innerHeight * .45).pop() || slides[0];
  const link = chapterLinks[Number(current.dataset.part) - 1];
  if (link === active) return;
  if (active) active.removeAttribute('aria-current');
  active = link;
  active.setAttribute('aria-current', 'step');
  const strip = active.parentElement;
  strip.scrollLeft += active.getBoundingClientRect().left - (innerWidth - active.offsetWidth) / 2;
}
window.addEventListener('scroll', updateChapter, {passive:true});
window.addEventListener('resize', updateChapter);
updateChapter();

// Keep the same controls and animated SVG in the article and the presenter.
function play(figure, running) {
  const svg = figure.querySelector('svg');
  if (running) svg.unpauseAnimations();
  else svg.pauseAnimations();
  figure.querySelector('.pause').textContent = running ? 'Pause' : 'Play';
}
function resetDiagram(figure, replay = false) {
  const svg = figure.querySelector('svg');
  const animate = replay || !reduced.matches;
  svg.setCurrentTime(animate ? 0 : parseFloat(svg.querySelector('[dur]').getAttribute('dur')) * .8);
  play(figure, animate);
}
document.querySelectorAll('.diagram').forEach(figure => {
  const svg = figure.querySelector('svg');
  figure.querySelector('.pause').onclick = () => play(figure, svg.animationsPaused());
  figure.querySelector('.replay').onclick = () => resetDiagram(figure, true);
  reduced.addEventListener('change', () => resetDiagram(figure));
  resetDiagram(figure);
});

// Run D, November 14. Signed heading_err (degrees) after the first 600 mm drive,
// one point per log in chronological order. Positive means right of target.
const errors = [
  .87,.68,-.11,-.43,.01,-.76,0,.71,-.88,-.61,1.42,-2.55,.52,1.95,-.38,
  .4,-.09,.07,.06,-.37,-.38,-.14,.76,-.23,-.1,-.14,-1.09,-.71,-.28,-.74,
  -.19,.45,.24,0,-.95,.33,.59,.29,-.01,.06,.22,-.41,.18,-.08,-.02,
  -.13,-1.28,.65,-.4,.07,-.13,.01,4.89,1.56,.17,.36,.37,.76,.31,-1.29,
  .08,.21,.65,.44,.24,-.37,-.29,-2.88,.63,-.06,.33,-.07,-1.23,.18,-.36
];
const trial = document.querySelector('#trial');
const output = document.querySelector('output[for="trial"]');
const dots = document.querySelector('#dots');
const chart = dots.ownerSVGElement;
const grade = value => Math.abs(value) <= 1 ? 0 : Math.abs(value) <= 2.5 ? 1 : 2;
const markers = errors.map((value, i) => {
  const dot = document.createElementNS(chart.namespaceURI, 'circle');
  dot.setAttribute('cx', 48 + i * 490 / (errors.length - 1));
  dot.setAttribute('cy', 148 - value * 25);
  dot.setAttribute('fill', ['#007658','#df9c00','#bd3927'][grade(value)]);
  dot.setAttribute('r', 3.6);
  dots.append(dot);
  return dot;
});
function inspect() {
  const i = trial.valueAsNumber - 1;
  const v = errors[i];
  const label = ['Green','Yellow','Red'][grade(v)];
  output.value = '#' + (i+1) + '  ' + (v>0?'+':'') + v.toFixed(2) + '° · ' + label;
  trial.setAttribute('aria-valuetext', output.value);
  markers.forEach((dot, j) => {
    dot.setAttribute('stroke', i===j ? '#101921' : 'none');
    dot.setAttribute('stroke-width', 2);
    dot.setAttribute('r', i===j ? 6 : 3.6);
  });
  dots.append(markers[i]);
}
trial.oninput = inspect;
chart.onclick = event => {
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(chart.getScreenCTM().inverse());
  trial.value = Math.round((point.x - 48) / 490 * (errors.length - 1)) + 1;
  inspect();
};
inspect();

function restoreSlide() {
  if (placeholder) placeholder.replaceWith(stage.firstElementChild);
  placeholder = null;
  stage.replaceChildren();
}
function show(i) {
  restoreSlide();
  index = i;
  const item = items[i];
  if (items === slides) {
    placeholder = document.createComment('slide');
    item.replaceWith(placeholder);
    stage.append(item);
    const figure = item.querySelector('.diagram');
    if (figure) resetDiagram(figure);
  } else {
    const figure = document.createElement('figure');
    const caption = document.createElement('figcaption');
    const photo = item.cloneNode();
    photo.loading = 'eager';
    figure.className = 'enlarged';
    caption.textContent = item.alt;
    figure.append(photo, caption);
    stage.append(figure);
  }
  select.selectedIndex = i;
  previous.disabled = i === 0;
  next.querySelector('span').textContent = i === items.length - 1 ? 'Finish' : 'Next';
  position.textContent = (i+1) + ' / ' + items.length;
  stage.scrollTop = 0;
}
let returnY, alreadyFullscreen;
function start(list, i) {
  alreadyFullscreen = !!document.fullscreenElement;
  returnY = scrollY;
  items = list;
  select.replaceChildren(...items.map((item, j) => new Option(
    list === slides ? item.dataset.part + ' / ' + item.dataset.title : 'Photo ' + (j+1), j
  )));
  viewer.setAttribute('aria-label', list === slides ? 'Robot design presentation' : 'Practice photos');
  viewer.showModal();
  show(i);
  next.focus();
}
function closeViewer() {
  if (document.fullscreenElement === document.documentElement && !alreadyFullscreen) document.exitFullscreen();
  restoreSlide();
  viewer.close();
  window.scrollTo(0, returnY);
  updateChapter();
}
document.querySelectorAll('[data-start]').forEach(b => {
  b.onclick = () => {
    const current = slides.findIndex(s => {
      const rect = s.getBoundingClientRect();
      return rect.top <= innerHeight / 2 && rect.bottom > innerHeight / 2;
    });
    start(slides, b.classList.contains('present') && current >= 0 ? current : 0);
  };
});
photos.forEach((photo, i) => photo.parentElement.onclick = () => start(photos, i));
select.onchange = () => {
  show(select.selectedIndex);
  next.focus();
};
previous.onclick = () => {if (index > 0) show(index - 1)};
next.onclick = () => index === items.length - 1 ? closeViewer() : show(index + 1);
exit.onclick = closeViewer;
viewer.oncancel = e => {e.preventDefault(); closeViewer()};
expand.hidden = !document.fullscreenEnabled;
expand.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { expand.hidden = true; }
};
viewer.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey || event.target.matches('select,input')) return;
  if (['ArrowRight','PageDown'].includes(event.key) || (event.key === ' ' && !event.target.closest('button'))) next.click();
  else if (['ArrowLeft','PageUp'].includes(event.key)) previous.click();
  else if (event.key === 'Home') show(0);
  else if (event.key === 'End') show(items.length - 1);
  else return;
  event.preventDefault();
});
