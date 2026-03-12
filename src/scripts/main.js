import { loadContent } from './content.js';

const app = document.querySelector('#app');

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function ensureMetaDescription(description) {
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = 'description';
    document.head.appendChild(tag);
  }
  tag.content = description;
}

function renderHeader(data, footer) {
  const menuItems = data.menu || [];
  const submenuGroups = (footer?.columns || []).map((col) => ({
    title: col.title,
    items: col.items || []
  }));

  const menuDesktop = menuItems
    .map(
      (item) => `
        <a class="site-menu__item" href="#" role="menuitem">
          <span>${esc(item)}</span>
          <img src="${esc(data.menuArrowSrc)}" alt="" aria-hidden="true" />
        </a>
      `
    )
    .join('');

  const mobileRows = menuItems
    .map((item, index) => {
      if (index === 0) {
        return `
          <div class="mobile-submenu__catalog-wrap">
            <button class="mobile-submenu__catalog" type="button" id="catalog-toggle">
              <span>${esc(item)}</span>
              <img src="${esc(data.menuArrowSrc)}" alt="" />
            </button>
            <div class="mobile-submenu__catalog-content" id="catalog-content">
              ${submenuGroups
                .map(
                  (group) => `
                <section class="mobile-submenu__group">
                  <h4>${esc(group.title)}</h4>
                  <ul>${group.items.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>
                </section>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      }

      return `
        <a class="mobile-submenu__catalog-link" href="#">
          <span>${esc(item)}</span>
          <img src="${esc(data.menuArrowSrc)}" alt="" />
        </a>
      `;
    })
    .join('');

  return `
    <header class="header" data-block-id="header">
      <div class="header__top">
        <img class="header__logo" src="${esc(data.logoSrc)}" alt="${esc(data.logoAlt)}" />
        <div class="header__rating">
          <div class="header__stars">
            <img src="${esc(data.starsSrc)}" alt="Рейтинг" />
            <img src="${esc(data.starsSrc)}" alt="Рейтинг" />
            <img src="${esc(data.starsSrc)}" alt="Рейтинг" />
            <img src="${esc(data.starsSrc)}" alt="Рейтинг" />
            <img src="${esc(data.starsSrc)}" alt="Рейтинг" />
          </div>

          <p>${esc(data.ratingText).replaceAll('\n', '<br/>')}</p>
        </div>
        <div class="header__line"></div>
        <div class="header__contacts">
          <div class="header__messengers">
            <img src="${esc(data.whatsappSrc)}" alt="WhatsApp" />
            <img src="${esc(data.telegramSrc)}" alt="Telegram" />
          </div>
          <div class="header__phone-wrap">
            <div class="header__phone">
              <img src="${esc(data.phoneIconSrc)}" alt="Телефон" />
              <span>${esc(data.phone)}</span>
            </div>
            <span class="header__schedule">${esc(data.schedule)}</span>
          </div>
        </div>
        <div class="header__line"></div>
        <button class="btn btn--red header__consult-btn" type="button">${esc(data.consultButton)}</button>
      </div>

      <div class="header__mobile-row">
        <img class="header__logo" src="${esc(data.logoSrc)}" alt="${esc(data.logoAlt)}" />
        <div class="header__mobile-icons">
          <a href="tel:+74951543385" class="header__icon-btn" aria-label="Позвонить">
            <img src="${esc(data.phoneIconSrc)}" alt="" />
          </a>
          <button class="header__icon-btn" type="button" aria-label="Открыть меню" id="mobile-menu-toggle">☰</button>
        </div>
      </div>

      <nav class="site-menu" aria-label="Основное меню">${menuDesktop}</nav>

      <div class="mobile-submenu" id="mobile-submenu" aria-hidden="true">
        <div class="mobile-submenu__buttons">
          <button class="btn btn--red mobile-submenu__cta mobile-submenu__consult-btn" type="button">${esc(data.consultButton)}</button>
        </div>
        <nav class="mobile-submenu__menu">${mobileRows}</nav>
        <div class="mobile-submenu__social-row">
          <img src="${esc(data.whatsappSrc)}" alt="WhatsApp" />
          <img src="${esc(data.telegramSrc)}" alt="Telegram" />
        </div>
        <div class="mobile-submenu__contacts">
          <div>
            <p>${esc(data.schedule)}</p>
            <p>${esc(data.phone)}</p>
          </div>
          <p>${esc(footer?.address || '')}</p>
        </div>
      </div>
    </header>
  `;
}

function renderHero(data) {
  return `
    <section class="hero" data-block-id="hero">

      <h1 class="hero__title"><span>${esc(data.titleLine1)}</span><br/>${esc(data.titleLine2)}</h1>
      
      <picture class="hero__media">
        <source media="(max-width: 900px)" srcset="/src/styles/images/union-mob.png" />
        <img class="hero__image" src="${esc(data.imageSrc)}" alt="Команда специалистов" />
      </picture>
      <div class="hero__text-block">
        <p class="hero__lead">${esc(data.leadStart)}<span>${esc(data.leadAccent)}</span>${esc(data.leadEnd)}</p>
        <p class="hero__secondary">${esc(data.secondaryStart)}<span>${esc(data.secondaryAccent)}</span>${esc(data.secondaryEnd)}</p>
      </div>
      <button class="btn btn--red hero__cta" type="button">${esc(data.cta)}</button>
    </section>
  `;
}

function renderFeatures(items) {
  const content = items
    .map(
      (item) => `
      <article class="feature-item">
        <div class="feature-item__icon-wrap"><img src="${esc(item.iconSrc)}" alt="" /></div>
        <p>${esc(item.text)}</p>
      </article>
    `
    )
    .join('');

  return `<section class="features" data-block-id="features">${content}</section>`;
}

function renderOffers(items) {
  return `
    <section class="offers" data-block-id="offers">
      ${items
        .map(
          (item) => `
        <article class="offer-card">
          <h2>${esc(item.title)}</h2>
          <p>${esc(item.text)}</p>
          <button class="btn btn--blue" type="button">${esc(item.button)}</button>
        </article>
      `
        )
        .join('')}
    </section>
  `;
}

function renderServices(data) {
  return `
    <section class="services" data-block-id="services">
      <h2>${esc(data.title)}</h2>
      <p class="services__subtitle">${esc(data.subtitle)}</p>
      <div class="services__grid">
        ${data.cards
          .map(
            (card) => `
          <article class="service-card">
            <p>${esc(card)}</p>
            <img src="${esc(data.cardIconSrc)}" alt="" />
          </article>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderFooter(data) {
  const columns = data.columns
    .map(
      (column) => `
      <div class="footer__column">
        <h4>${esc(column.title)}</h4>
        <ul>${column.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      </div>
    `
    )
    .join('');

  return `
    <footer class="footer" data-block-id="footer">
      <img class="footer__logo" src="${esc(data.logoSrc)}" alt="Логотип" />
      <nav class="footer__nav">${(data.nav || []).map((item) => `<a href="#">${esc(item)}</a>`).join('')}</nav>
      <div class="footer__columns">${columns}</div>

      <div class="footer__meta">
        <div class="footer__contacts">
          <p>${esc(data.address)}</p>
          <p>${esc(data.workTime)}</p>
          <p>${esc(data.phone)}</p>
                    <div class="footer__messengers">
           <img src="${esc(data.whatsappSrc)}" alt="WhatsApp" />
           <img src="${esc(data.telegramSrc)}" alt="Telegram" />
          </div>
        </div>
        <div class="footer__social">
        <p>${esc(data.socialTitle)}</p>
        <div class="footer__social-icons">${(data.socialIcons || [])
      .map((icon) => `<img src="${esc(icon)}" alt="" />`)
      .join('')}</div>
        </div>
                <div class="footer__actions">
        
          <button class="btn btn--red footer__help-btn" type="button">${esc(data.specialistButton)}</button>
        <div class="footer__gov-links">
            ${(data.govLinks || [])
      .map(
          (link) => `
        <span>
          <img src="${esc(link.icon)}" alt="" />
          ${esc(link.text)}
        </span>
      `
      )
      .join('')}
        </div>
          
        </div>
      </div>

      


      

      <p class="footer__legal">${esc(data.legal)}</p>
      <p class="footer__seo">${esc(data.seoLine)}</p>
    </footer>
  `;
}

function renderPage(content) {
  const map = {
    header: () => renderHeader(content.header, content.footer),
    hero: () => renderHero(content.hero),
    features: () => renderFeatures(content.features),
    offers: () => renderOffers(content.offers),
    services: () => renderServices(content.services),
    footer: () => renderFooter(content.footer)
  };

  const blocks = content.blockOrder
    .map((id) => map[id])
    .filter(Boolean)
    .map((render) => render())
    .join('');

  app.innerHTML = `<main class="page">${blocks}</main>`;
}

const content = loadContent();
ensureMetaDescription(content.metaDescription);
renderPage(content);

const menuButton = document.querySelector('#mobile-menu-toggle');
const mobileMenu = document.querySelector('#mobile-submenu');
const catalogToggle = document.querySelector('#catalog-toggle');
const catalogContent = document.querySelector('#catalog-content');

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}

if (catalogToggle && catalogContent) {
  catalogToggle.addEventListener('click', () => {
    const expanded = catalogContent.classList.toggle('is-open');
    catalogToggle.classList.toggle('is-open', expanded);
  });
}
