'use strict';

const STORAGE_KEY = 'lagjja-ime-reports-v1';
const form = document.getElementById('report-form');
const categoryInput = document.getElementById('category');
const locationInput = document.getElementById('location');
const descriptionInput = document.getElementById('description');
const editingIdInput = document.getElementById('editing-id');
const reportsList = document.getElementById('reports-list');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search');
const filterInput = document.getElementById('filter');
const message = document.getElementById('form-message');
const submitButton = document.getElementById('submit-btn');
const cancelEditButton = document.getElementById('cancel-edit');
const charCount = document.getElementById('char-count');

const categoryIcons = {
  'Gropa në rrugë': '🛣️',
  'Ndriçimi publik': '💡',
  'Mbeturina': '♻️',
  'Tjetër': '📌'
};

function loadReports() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(item =>
      item && typeof item.id === 'string' &&
      typeof item.category === 'string' &&
      typeof item.location === 'string' &&
      typeof item.description === 'string'
    ) : [];
  } catch (error) {
    console.error('Nuk u lexuan raportimet e ruajtura:', error);
    return [];
  }
}

let reports = loadReports();

function saveReports() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    return true;
  } catch (error) {
    console.error('Ruajtja dështoi:', error);
    showMessage('Nuk u ruajtën të dhënat. Kontrollo hapësirën e shfletuesit.', 'error');
    return false;
  }
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = `form-message ${type || ''}`;
}

function formatDate(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'Data e panjohur';
  return new Intl.DateTimeFormat('sq-AL', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  }).format(date);
}

function updateStatistics() {
  document.getElementById('stat-total').textContent = reports.length;
  document.getElementById('stat-roads').textContent = reports.filter(r => r.category === 'Gropa në rrugë').length;
  document.getElementById('stat-light').textContent = reports.filter(r => r.category === 'Ndriçimi publik').length;
  document.getElementById('stat-waste').textContent = reports.filter(r => r.category === 'Mbeturina').length;
  document.getElementById('report-count').textContent = reports.length;
}

function createReportCard(report) {
  const article = document.createElement('article');
  article.className = 'report-card';

  const top = document.createElement('div');
  top.className = 'report-card-top';
  const chip = document.createElement('span');
  chip.className = 'category-chip';
  chip.textContent = `${categoryIcons[report.category] || '📌'} ${report.category}`;
  const date = document.createElement('time');
  date.className = 'report-date';
  date.dateTime = report.updatedAt || report.createdAt;
  date.textContent = formatDate(report.updatedAt || report.createdAt);
  top.append(chip, date);

  const heading = document.createElement('h3');
  heading.textContent = report.location;
  const location = document.createElement('p');
  location.className = 'report-location';
  location.textContent = '📍 Lokacioni i raportuar';
  const description = document.createElement('p');
  description.className = 'report-description';
  description.textContent = report.description;

  const actions = document.createElement('div');
  actions.className = 'report-card-actions';
  const edit = document.createElement('button');
  edit.className = 'small-btn';
  edit.type = 'button';
  edit.textContent = '✎ Ndrysho';
  edit.addEventListener('click', () => startEdit(report.id));
  const remove = document.createElement('button');
  remove.className = 'small-btn delete';
  remove.type = 'button';
  remove.textContent = 'Fshije';
  remove.addEventListener('click', () => deleteReport(report.id));
  actions.append(edit, remove);
  article.append(top, heading, location, description, actions);
  return article;
}

function renderReports() {
  const query = searchInput.value.trim().toLocaleLowerCase('sq-AL');
  const selectedCategory = filterInput.value;
  const filtered = reports.filter(report => {
    const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
    const searchable = `${report.location} ${report.description} ${report.category}`.toLocaleLowerCase('sq-AL');
    return matchesCategory && searchable.includes(query);
  });

  reportsList.replaceChildren();
  filtered.forEach(report => reportsList.appendChild(createReportCard(report)));
  emptyState.hidden = filtered.length > 0;
  if (reports.length > 0 && filtered.length === 0) {
    emptyState.querySelector('h3').textContent = 'Nuk u gjet asnjë raportim';
    emptyState.querySelector('p').textContent = 'Provo një fjalë tjetër ose ndrysho filtrin.';
    emptyState.querySelector('a').hidden = true;
  } else if (reports.length === 0) {
    emptyState.querySelector('h3').textContent = 'Ende nuk ka raportime';
    emptyState.querySelector('p').textContent = 'Raportimi yt i parë mund të jetë këtu. Fillo duke plotësuar formularin.';
    emptyState.querySelector('a').hidden = false;
  }
  updateStatistics();
}

function resetForm() {
  form.reset();
  editingIdInput.value = '';
  submitButton.innerHTML = 'Dërgo raportimin <span aria-hidden="true">→</span>';
  cancelEditButton.hidden = true;
  charCount.textContent = '0';
}

function startEdit(id) {
  const report = reports.find(item => item.id === id);
  if (!report) return;
  editingIdInput.value = report.id;
  categoryInput.value = report.category;
  locationInput.value = report.location;
  descriptionInput.value = report.description;
  charCount.textContent = descriptionInput.value.length;
  submitButton.textContent = 'Ruaj ndryshimet';
  cancelEditButton.hidden = false;
  showMessage('Po ndryshon raportimin. Përfundo duke ruajtur ndryshimet.', 'success');
  document.getElementById('report').scrollIntoView({ behavior: 'smooth' });
}

function deleteReport(id) {
  const report = reports.find(item => item.id === id);
  if (!report) return;
  if (!window.confirm('A je i/e sigurt që dëshiron ta fshish këtë raportim?')) return;
  reports = reports.filter(item => item.id !== id);
  if (saveReports()) {
    if (editingIdInput.value === id) resetForm();
    renderReports();
    showMessage('Raportimi u fshi me sukses.', 'success');
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const category = categoryInput.value;
  const location = locationInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!category || !location || !description) {
    showMessage('Ju lutem plotësoni të gjitha fushat e detyrueshme.', 'error');
    return;
  }
  if (location.length < 3) {
    showMessage('Lokacioni duhet të ketë së paku 3 karaktere.', 'error');
    locationInput.focus();
    return;
  }
  if (description.length < 10) {
    showMessage('Përshkrimi duhet të ketë së paku 10 karaktere.', 'error');
    descriptionInput.focus();
    return;
  }

  const now = new Date().toISOString();
  const editingId = editingIdInput.value;
  if (editingId) {
    const index = reports.findIndex(item => item.id === editingId);
    if (index === -1) {
      showMessage('Raportimi që po ndryshon nuk u gjet.', 'error');
      resetForm();
      return;
    }
    reports[index] = { ...reports[index], category, location, description, updatedAt: now };
  } else {
    reports.unshift({
      id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      category, location, description, createdAt: now
    });
  }

  if (saveReports()) {
    renderReports();
    resetForm();
    showMessage(editingId ? 'Ndryshimet u ruajtën me sukses.' : 'Raportimi u shtua me sukses!', 'success');
    document.getElementById('reports').scrollIntoView({ behavior: 'smooth' });
  }
});

cancelEditButton.addEventListener('click', () => {
  resetForm();
  showMessage('Ndryshimi u anulua.', '');
});
searchInput.addEventListener('input', renderReports);
filterInput.addEventListener('change', renderReports);
descriptionInput.addEventListener('input', () => {
  charCount.textContent = descriptionInput.value.length;
});

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
renderReports();
