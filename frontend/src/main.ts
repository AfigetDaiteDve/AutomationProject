import '@/mainStyle.css';

//! DOM {
import { headerElement } from '@/components/header/header.ts';
import { footerElement } from '@/components/footer/footer.ts';
//! }

const app = document.querySelector('#app');
if (!(app instanceof HTMLDivElement)) throw new Error('Not found ".app"');

const header = headerElement();

const footer = footerElement();

app.append(header, footer);
