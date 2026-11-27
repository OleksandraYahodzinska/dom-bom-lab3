document.addEventListener('DOMContentLoaded', () => {
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const filterButtons = document.querySelectorAll('.filter-btn');

  let currentFilter = 'all';

  function createTodoElement(taskText) {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const leftDiv = document.createElement('div');
    leftDiv.className = 'todo-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', () => {
      li.classList.toggle('completed', checkbox.checked);
      applyFilter();
    });

    const span = document.createElement('span');
    span.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Видалити';
    deleteBtn.addEventListener('click', () => {
      li.remove();
    });

    leftDiv.append(checkbox, span);
    li.append(leftDiv, deleteBtn);

    return li;
  }

  function applyFilter() {
    const items = todoList.querySelectorAll('.todo-item');
    items.forEach((item) => {
      const isCompleted = item.classList.contains('completed');
      if (currentFilter === 'all') {
        item.style.display = 'flex';
      } else if (currentFilter === 'active') {
        item.style.display = isCompleted ? 'none' : 'flex';
      } else if (currentFilter === 'completed') {
        item.style.display = isCompleted ? 'flex' : 'none';
      }
    });
  }

  todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = todoInput.value.trim();
    if (!value) return;

    const newTodo = createTodoElement(value);
    todoList.append(newTodo);
    todoInput.value = '';
    applyFilter();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      applyFilter();
    });
  });

  todoList.append(
    createTodoElement('Вивчити дерево вузлів DOM'),
    createTodoElement('Перевірити захист від XSS (<img src=x onerror=alert(1)>)')
  );


  const tbody = document.getElementById('perf-tbody');
  const perfResult = document.getElementById('perf-result');
  const btnDirect = document.getElementById('btn-direct');
  const btnFragment = document.getElementById('btn-fragment');
  const btnClearTable = document.getElementById('btn-clear-table');

  const ROWS_COUNT = 2000;

  function createTableRow(index) {
    const tr = document.createElement('tr');

    const tdNum = document.createElement('td');
    tdNum.textContent = index;

    const tdId = document.createElement('td');
    tdId.textContent = `ITEM-${10000 + index}`;

    const tdStatus = document.createElement('td');
    tdStatus.textContent = index % 2 === 0 ? 'Активний' : 'Очікує';

    tr.append(tdNum, tdId, tdStatus);
    return tr;
  }

  btnDirect.addEventListener('click', () => {
    tbody.replaceChildren();

    console.time('Direct DOM Insertion');
    const start = performance.now();

    for (let i = 1; i <= ROWS_COUNT; i++) {
      const row = createTableRow(i);
      tbody.appendChild(row);
      void tbody.offsetHeight; 
    }

    const end = performance.now();
    console.timeEnd('Direct DOM Insertion');

    const duration = (end - start).toFixed(2);
    perfResult.textContent = `Варіант А: ${duration} мс`;
  });

  btnFragment.addEventListener('click', () => {
    tbody.replaceChildren();

    console.time('DocumentFragment Insertion');
    const start = performance.now();

    const fragment = document.createDocumentFragment();
    for (let i = 1; i <= ROWS_COUNT; i++) {
      const row = createTableRow(i);
      fragment.appendChild(row);
    }

    tbody.appendChild(fragment);
    void tbody.offsetHeight;

    const end = performance.now();
    console.timeEnd('DocumentFragment Insertion');

    const duration = (end - start).toFixed(2);
    perfResult.textContent = `Варіант Б: ${duration} мс`;
  });

  btnClearTable.addEventListener('click', () => {
    tbody.replaceChildren();
    perfResult.textContent = 'Таблицю очищено';
  });


  const routerView = document.getElementById('router-view');
  const currentUrlDisplay = document.getElementById('current-url');
  const tabButtons = document.querySelectorAll('.tab-btn');

  const routes = {
    '/home': {
      title: 'Головна сторінка',
      content: 'Ласкаво просимо до SPA-додатку'
    },
    '/profile': {
      title: 'Профіль користувача',
      content: 'Студент курсу "Програмування клієнтських систем"'
    },
    '/settings': {
      title: 'Налаштування системи',
      content: 'Тут можна керувати параметрами інтерфейсу'
    }
  };

  function renderRoute(path) {
    const activePath = routes[path] ? path : '/home';
    const routeData = routes[activePath];

    routerView.replaceChildren();
    const h3 = document.createElement('h3');
    h3.textContent = routeData.title;
    const p = document.createElement('p');
    p.textContent = routeData.content;
    routerView.append(h3, p);

    tabButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === activePath);
    });

    currentUrlDisplay.textContent = window.location.pathname;
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetRoute = btn.dataset.route;
      if (window.location.pathname !== targetRoute) {
        window.history.pushState({ route: targetRoute }, '', targetRoute);
        renderRoute(targetRoute);
      }
    });
  });

  window.addEventListener('popstate', (event) => {
    const routeFromState = event.state?.route || window.location.pathname;
    renderRoute(routeFromState);
  });

  renderRoute(window.location.pathname);


  const container = document.getElementById('container');

  const factsData = [
    { id: 1, title: 'DOM Tree', desc: 'Кожен HTML-тег перетворюється браузером на об’єкт Element у дереві вузлів' },
    { id: 2, title: 'Event Bubbling', desc: 'Подія спливає від цільового елемента вгору до document та window' },
    { id: 3, title: 'DocumentFragment', desc: 'Легковаговий контейнер у пам’яті, що не є частиною живого DOM-дерева' },
    { id: 4, title: 'History API', desc: 'Дозволяє змінювати URL-адресу в адресному рядку без HTTP-запиту на сервер' },
    { id: 5, title: 'XSS Захист', desc: 'Властивість textContent екранує HTML-теги, перетворюючи їх на звичайний текст' },
    { id: 6, title: 'closest()', desc: 'Шукає найближчий батьківський елемент або сам елемент, що відповідає CSS-селектору' }
  ];

  const gridFragment = document.createDocumentFragment();
  factsData.forEach((fact) => {
    const card = document.createElement('div');
    card.className = 'item';
    card.dataset.id = fact.id;

    const title = document.createElement('h4');
    title.textContent = fact.title;

    const desc = document.createElement('p');
    desc.textContent = fact.desc;

    card.append(title, desc);
    gridFragment.appendChild(card);
  });
  container.appendChild(gridFragment);

  container.addEventListener('click', (event) => {
    const item = event.target.closest('.item');

    if (!item || !container.contains(item)) return;

    item.classList.toggle('highlighted');
    console.log(`Клік по картці ID: ${item.dataset.id} (${item.querySelector('h4').textContent})`);
  });
});