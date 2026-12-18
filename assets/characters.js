'use strict';

// 新增角色时复制一项，填写名称、配队和插画。href 留空时自动显示「开发中」。
// 图片与链接均相对于项目首页。可复用已有背景，portrait 可省略。
const characters = [
  {
    name: '迪卢克',
    english: 'Diluc',
    build: '魔女套 · 融化 / 蒸发',
    description: '比较攻击、暴伤、增伤与精通的收益',
    background: 'assets/dawn.svg',
    portrait: 'assets/diluc.png',
    accent: '#912633',
    href: './diluc-melt/'
  },
  {
    name: '桑多涅',
    english: 'Sandrone',
    build: '星超导体系',
    description: '比较攻击、暴伤、星伤与精通的收益',
    background: 'assets/twilight.svg',
    portrait: 'assets/clockwork.svg',
    accent: '#424977',
    href: './sandrone/'
  }
];

function characterCard(character) {
  const card = document.querySelector('#card').content.cloneNode(true);
  const find = selector => card.querySelector(selector);
  const { name, english, build, description, background, portrait, accent, href } = character;
  find('article').style.setProperty('--accent', accent);
  find('.art').style.backgroundImage = 'url("' + background + '")';
  find('h2').textContent = name;
  find('.name span').textContent = english;
  find('h3').textContent = build;
  find('.info p').textContent = description;
  if (portrait) find('.portrait').src = portrait;
  else find('.portrait').remove();

  if (href) {
    const link = find('.enter');
    link.href = href;
    link.setAttribute('aria-label', '进入' + name + '词条收益计算器');
    find('.pending').remove();
  } else {
    find('.enter').remove();
  }
  return card;
}

document.querySelector('#characters').append(...characters.map(characterCard));
