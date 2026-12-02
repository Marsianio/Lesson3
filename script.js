// Theme toggle (Lesson 2 + 3: find -> react -> change)
const btn = document.querySelector('#theme');

btn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  btn.textContent = isDark ? 'Light mode' : 'Dark mode';
});

// Step 1: Projects as data (with image and link fields)
const projects = [
  {
    title: 'My first page',
    text: 'Pure semantic HTML structure without external styles.',
    tag: 'html',
    image: 'images/project-html.svg',
    link: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  },
  {
    title: 'Café landing page',
    text: 'Responsive coffee shop layout built with Flexbox and CSS Grid.',
    tag: 'css',
    image: 'images/project-css.svg',
    link: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },
  {
    title: 'Personal site',
    text: 'Portfolio page with dark mode toggle and live deployment.',
    tag: 'js',
    image: 'images/project-site.svg',
    link: 'https://github.com/Stevestar414/aurelia-grand-hotel',
  },
  {
    title: 'Filterable project cards',
    text: 'Cards rendered dynamically from an array using .map() and .filter().',
    tag: 'js',
    image: 'images/project-cards.svg',
    link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
  },
  {
    title: 'Async contact form',
    text: 'Form validation in JavaScript with real email delivery via fetch().',
    tag: 'js',
    image: 'images/project-form.svg',
    link: 'https://formspree.io/',
  },
];

// Step 2: Data -> Cards (+ project counter "X of Y")
const list = document.querySelector('.cards');
const count = document.querySelector('#project-count');

function showProjects(items) {
  count.textContent = `Showing ${items.length} of ${projects.length} projects`;

  list.innerHTML = items.map(p => `
    <article class="card">
      <img class="card-image" src="${p.image}" alt="${p.title}">
      <div class="card-body">
        <div class="card-top">
          <h3>${p.title}</h3>
          <span class="tag">${p.tag}</span>
        </div>
        <p>${p.text}</p>
        <a class="card-link" href="${p.link}" target="_blank" rel="noopener noreferrer">
          View project &rarr;
        </a>
      </div>
    </article>`).join('');
}

showProjects(projects);

// Step 3: Filter buttons + highlight active filter button
const buttons = document.querySelectorAll('.filters button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');

    const tag = button.dataset.tag;
    const result = tag === 'all'
      ? projects
      : projects.filter(p => p.tag === tag);

    showProjects(result);
  });
});

// Steps 5 & 6: Contact form validation and Formspree fetch submission
const form = document.querySelector('#contact-form');
const note = document.querySelector('#form-note');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  note.className = '';

  const text = form.message.value.trim();
  if (text.length < 10) {
    note.textContent = 'Please write at least 10 characters.';
    note.classList.add('error');
    return;
  }

  note.textContent = 'Sending…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      note.textContent = 'Thanks! I will reply soon.';
      note.classList.add('success');
      form.reset();
    } else {
      note.textContent = 'Something went wrong. Try again.';
      note.classList.add('error');
    }
  } catch {
    note.textContent = 'Network error. Please try again.';
    note.classList.add('error');
  }
});
