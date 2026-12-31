import { verses } from './verses.js';
import { makeImage } from './image.js';

const $ = selector => document.querySelector(selector);
const homepage = $('link[rel=canonical]').href;
const key = 'new-year-verse:2027:reading';
const credit = $('.credit').textContent;
const passageID = row => row.book + '-' + row.verse;

let remembered = true;
let selected = readStored();
let imageJob;
let timer;

function readStored() {
  try {
    const id = localStorage.getItem(key);
    return verses.find(row => passageID(row) === id);
  } catch {
    remembered = false;
  }
}

function receive() {
  // Only choose on the first request. Other tabs may already have a reading.
  selected = readStored() || selected;
  if (!selected) {
    selected = verses[Math.floor(Math.random() * verses.length)];
    try {
      localStorage.setItem(key, passageID(selected));
    } catch {
      remembered = false;
    }
  }
  location.hash = 'my-verse';
}

function showPage() {
  if (location.hash === '#my-verse' && !selected) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  const showReading = location.hash === '#my-verse' && selected;
  document.body.classList.toggle('viewing', !!showReading);
  $('#reading').hidden = !showReading;
  $('#welcome').hidden = !!showReading;
  if (selected) $('#receive span').textContent = '내 말씀 다시 보기';
  window.scrollTo(0, 0);
  if (!showReading) return;

  const { lines, name, verse, book } = selected;
  const [chapter, number] = verse.split(':');
  const source = $('#source');
  const reference = name + ' ' + verse;
  source.querySelector('span').textContent = reference;
  source.href = 'https://www.bskorea.or.kr/bible/korbibReadpage.php?version=HAN&book='
      + book + '&chap=' + chapter + '&sec=' + number + '#focus';
  source.title = reference + ' 대한성서공회에서 본문 읽기 (새 창)';
  source.setAttribute('aria-label', source.title);
  $('#verse').textContent = lines.join('\n');
  $('#verse').classList.toggle('long', lines.length >= 5);
  $('#temporary').hidden = remembered;
  fitVerse(lines);
  document.fonts.ready.then(() => fitVerse(lines));
  $('#reading-title').focus({preventScroll: true});
}

function fitVerse(lines) {
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '700 100px ' + getComputedStyle($('#verse')).fontFamily;
  const widest = Math.max(...lines.map(line => ctx.measureText(line).width)) / 100;
  const desired = Math.min(7.25, 92 / widest);
  $('#verse').style.setProperty('--fitted', 'max(17px, ' + desired + 'vw)');
}

function notify(message) {
  clearTimeout(timer);
  $('#toast').textContent = message;
  timer = setTimeout(() => { $('#toast').textContent = ''; }, 3000);
}

function shareText() {
  return selected.lines.join(' ') + '\n' + selected.name + ' ' + selected.verse + '\n' + credit;
}

async function share() {
  const text = shareText();
  if (navigator.share) {
    try {
      await navigator.share({ title: '2027 새해 말씀', text });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    notify('말씀을 복사했어요. 나누고 싶은 곳에 붙여 넣으세요.');
  } catch {
    const field = $('#copy-dialog textarea');
    field.value = text;
    $('#copy-dialog').showModal();
    field.select();
  }
}

async function save() {
  const button = $('#save');
  if (button.disabled) return;
  button.disabled = true;
  button.setAttribute('aria-busy', 'true');
  try {
    imageJob ??= makeImage(selected, credit, $('#illustration'));
    const link = $('#image-dialog a');
    link.href = await imageJob;
    link.download = '2027-새해말씀-' + selected.name + selected.verse.replace(':','-') + '.png';
    if (navigator.maxTouchPoints > 0 || !('download' in link)) {
      $('#image-dialog img').src = link.href;
      $('#image-dialog').showModal();
    } else {
      link.click();
      notify('말씀 이미지 다운로드를 시작했어요.');
    }
  } catch {
    imageJob = null;
    notify('이미지를 저장하지 못했어요. 인터넷 연결을 확인해 주세요.');
  } finally {
    button.disabled = false;
    button.removeAttribute('aria-busy');
  }
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

$('.join').addEventListener('click', () => {
  $('#link span').textContent = '접속 링크 복사';
  $('#invite input').hidden = true;
  $('#invite').showModal();
});
$('#link').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(homepage);
    $('#link span').textContent = '링크를 복사했어요';
  } catch {
    const input = $('#invite input');
    input.value = homepage;
    input.hidden = false;
    input.select();
  }
});

for (let i = 0; i < 26; ++i) {
  const star = document.createElement('i');
  const rand = Math.random;
  star.style.setProperty('--size', (1 + rand() * 1.9) + 'px');
  star.style.left = (rand() * 100) + '%';
  star.style.top = (rand() * 55) + '%';
  star.style.animationDelay = (-10 * rand()) + 's';
  $('.stars').append(star);
}

$('#receive').disabled = false;
$('#receive').addEventListener('click', receive);
$('#share-verse').addEventListener('click', share);
$('#save').addEventListener('click', save);
window.addEventListener('hashchange', showPage);
window.addEventListener('pageshow', () => {
  if (!selected) selected = readStored();
  if (selected) $('#receive span').textContent = '내 말씀 다시 보기';
});
showPage();
