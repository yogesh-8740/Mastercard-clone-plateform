const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const year = document.getElementById('year');
const reqForm = document.getElementById('reqForm');
const reqInput = document.getElementById('reqInput');
const reqList = document.getElementById('reqList');
const reqStatus = document.getElementById('reqStatus');
const STORAGE_KEY = 'mc-platform-requirements';

if (year) year.textContent = new Date().getFullYear();

function getRequirements() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveRequirements(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function renderRequirements(items) {
  if (!reqList) return;

  reqList.innerHTML = '';

  if (!items.length) {
    const emptyItem = document.createElement('li');
    emptyItem.textContent = 'No requirements yet. Add your first Java-ready requirement.';
    emptyItem.style.color = '#696969';
    reqList.appendChild(emptyItem);
    return;
  }

  items.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item}</span>`;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'req-remove';
    removeButton.textContent = '×';
    removeButton.setAttribute('aria-label', `Remove ${item}`);
    removeButton.addEventListener('click', () => {
      const updated = getRequirements().filter((_, i) => i !== index);
      saveRequirements(updated);
      renderRequirements(updated);
      if (reqStatus) {
        reqStatus.textContent = 'Requirement removed. You can keep refining the brief.';
      }
    });

    li.appendChild(removeButton);
    reqList.appendChild(li);
  });
}

if (reqForm && reqInput && reqList) {
  renderRequirements(getRequirements());

  reqForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = reqInput.value.trim();

    if (!value) {
      if (reqStatus) reqStatus.textContent = 'Please enter a requirement before adding it.';
      return;
    }

    const current = getRequirements();
    if (current.includes(value)) {
      if (reqStatus) reqStatus.textContent = 'That requirement is already on the list.';
      reqInput.value = '';
      return;
    }

    const updated = [value, ...current].slice(0, 10);
    saveRequirements(updated);
    renderRequirements(updated);
    reqInput.value = '';

    if (reqStatus) {
      reqStatus.textContent = `Added “${value}”. Your Java-first brief is now ready for review.`;
    }
  });
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
