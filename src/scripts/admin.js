import { defaultContent, loadContent, resetContent, saveContent } from './content.js';

const state = loadContent();

const metaInput = document.querySelector('#meta-description');
const blockOrder = document.querySelector('#block-order');
const dynamicFields = document.querySelector('#dynamic-fields');
const saveBtn = document.querySelector('#save');
const resetBtn = document.querySelector('#reset');
const statusEl = document.querySelector('#status');

const blockLabels = {
  header: 'Header',
  hero: 'Hero',
  features: 'Features',
  offers: 'Offers',
  services: 'Services',
  footer: 'Footer'
};

function showStatus(message) {
  statusEl.textContent = message;
  setTimeout(() => {
    statusEl.textContent = '';
  }, 2500);
}

function move(array, from, to) {
  const next = [...array];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function setByPath(obj, path, value) {
  let current = obj;
  for (let i = 0; i < path.length - 1; i += 1) {
    current = current[path[i]];
  }
  current[path[path.length - 1]] = value;
}

function getByPath(obj, path) {
  return path.reduce((acc, key) => acc[key], obj);
}

function createPrimitiveField(path, value) {
  const wrapper = document.createElement('label');
  wrapper.className = 'admin__field';

  const title = document.createElement('span');
  title.textContent = path.join('.');

  const isLong = String(value).length > 70;
  const input = document.createElement(isLong ? 'textarea' : 'input');
  input.value = value;
  input.addEventListener('input', (event) => {
    const nextValue = typeof value === 'number' ? Number(event.target.value || 0) : event.target.value;
    setByPath(state, path, nextValue);
  });

  wrapper.append(title, input);
  return wrapper;
}

function buildFields(container, value, path = []) {
  if (typeof value === 'string' || typeof value === 'number') {
    container.append(createPrimitiveField(path, value));
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      const group = document.createElement('div');
      group.className = 'admin__group';

      const title = document.createElement('p');
      title.className = 'admin__group-title';
      title.textContent = `${path.join('.')}[${index}]`;
      group.append(title);

      buildFields(group, item, [...path, index]);
      container.append(group);
    });
    return;
  }

  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, child]) => {
      const nextPath = [...path, key];
      if (typeof child === 'string' || typeof child === 'number') {
        container.append(createPrimitiveField(nextPath, child));
      } else {
        const group = document.createElement('div');
        group.className = 'admin__group';

        const title = document.createElement('p');
        title.className = 'admin__group-title';
        title.textContent = nextPath.join('.');
        group.append(title);

        buildFields(group, child, nextPath);
        container.append(group);
      }
    });
  }
}

function renderBlockOrder() {
  blockOrder.innerHTML = '';

  state.blockOrder.forEach((id, index) => {
    const row = document.createElement('div');
    row.className = 'admin__order-row';

    const title = document.createElement('strong');
    title.textContent = blockLabels[id] || id;

    const up = document.createElement('button');
    up.type = 'button';
    up.textContent = 'Вверх';
    up.disabled = index === 0;
    up.addEventListener('click', () => {
      state.blockOrder = move(state.blockOrder, index, index - 1);
      renderBlockOrder();
    });

    const down = document.createElement('button');
    down.type = 'button';
    down.textContent = 'Вниз';
    down.disabled = index === state.blockOrder.length - 1;
    down.addEventListener('click', () => {
      state.blockOrder = move(state.blockOrder, index, index + 1);
      renderBlockOrder();
    });

    row.append(title, up, down);
    blockOrder.append(row);
  });
}

function renderFields() {
  dynamicFields.innerHTML = '';
  const editableRoot = {
    header: state.header,
    hero: state.hero,
    features: state.features,
    offers: state.offers,
    services: state.services,
    footer: state.footer
  };
  buildFields(dynamicFields, editableRoot, []);
}

metaInput.value = state.metaDescription;
metaInput.addEventListener('input', (event) => {
  state.metaDescription = event.target.value;
});

saveBtn.addEventListener('click', () => {
  saveContent(state);
  showStatus('Сохранено. Обновите сайт в соседней вкладке.');
});

resetBtn.addEventListener('click', () => {
  resetContent();
  const fresh = JSON.parse(JSON.stringify(defaultContent));
  Object.keys(state).forEach((key) => {
    delete state[key];
  });
  Object.assign(state, fresh);

  metaInput.value = state.metaDescription;
  renderBlockOrder();
  renderFields();
  showStatus('Контент сброшен к дефолтному состоянию.');
});

renderBlockOrder();
renderFields();
