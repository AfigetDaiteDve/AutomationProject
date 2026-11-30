import { el } from '@/helper/helper.ts';

export function headerElement(): HTMLHeadElement {
  const header = el('footer');

  const wrapperHeader = el('div', { class: ['wrapper-header'] });
  const containerHeader = el('div', { class: ['container-header'] });
  wrapperHeader.append(containerHeader);

  //* sections nav
  const sectionNav = el('div', { class: ['sectionNav-header'] });
  containerHeader.append(sectionNav);

  const mainLogo = el('div', { class: ['logo__Nav'] });
  const logo = el('img', { class: ['logo__Nav'] });
  mainLogo.append(logo);

  //! mainNav
  const mainNav = el('div', { class: ['main__Nav'] });

  const btnMainNav1 = el('div', { class: ['mainNavBtn__1'] });
  const aMainNav1 = el('a', { class: ['mainNava__1'] });
  aMainNav1.textContent = 'TEXT';
  btnMainNav1.append(aMainNav1);

  const btnMainNav2 = el('div', { class: ['mainNavBtn__1'] });
  const aMainNav2 = el('a', { class: ['mainNava__1'] });
  aMainNav2.textContent = 'TEXT';
  btnMainNav2.append(aMainNav2);

  const btnMainNav3 = el('div', { class: ['mainNavBtn__1'] });
  const aMainNav3 = el('a', { class: ['mainNava__1'] });
  aMainNav3.textContent = 'TEXT';
  btnMainNav3.append(aMainNav3);

  const btnMainNav4 = el('div', { class: ['mainNavBtn__1'] });
  const aMainNav4 = el('a', { class: ['mainNava__1'] });
  aMainNav4.textContent = 'TEXT';
  btnMainNav4.append(aMainNav4);

  mainNav.append(btnMainNav1, btnMainNav2, btnMainNav3, btnMainNav4);

  //! auth
  const authNav = el('div', { class: ['auth__Nav'] });

  const authNavDiv1 = el('div', { class: ['authNavDiv__1'] });
  const authNavBtn1 = el('button', { class: ['authNavBtn__1'] });
  const authNavSpan1 = el('span', { class: ['authNavSpan__1'] });
  authNavSpan1.textContent = 'TEXT';
  authNavDiv1.append(authNavBtn1);
  authNavBtn1.append(authNavSpan1);

  const authNavDiv2 = el('div', { class: ['authNavDiv__1'] });
  const authNavBtn2 = el('button', { class: ['authNavBtn__1'] });
  const authNavSpan2 = el('span', { class: ['authNavSpan__1'] });
  authNavSpan2.textContent = 'TEXT';
  authNavDiv2.append(authNavBtn2);
  authNavBtn2.append(authNavSpan2);

  authNav.append(authNavDiv1, authNavDiv2);
  sectionNav.append(mainLogo, mainNav, authNav);

  header.append(wrapperHeader);
  return header;
}
