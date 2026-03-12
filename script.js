const STORAGE_KEY = 'salesflow_clients';

const state = {
  clients: [],
  activeFilter: 'all',
  currentView: 'dashboard',
  editingId: null,
  searchQuery: '',
};

const stages = ['Lead', 'Contactado', 'Propuesta', 'Cerrado'];

const integrations = [
  {
    id: 'gmail',
    name: 'Gmail',
    emoji: '📧',
    tag: 'Email',
    desc: 'Sincroniza correos enviados y recibidos con cada contacto del CRM.',
    connected: true,
  },
  {
    id: 'gcalendar',
    name: 'Google Calendar',
    emoji: '📅',
    tag: 'Calendario',
    desc: 'Vincula reuniones y eventos al pipeline. Visualiza tu agenda desde el CRM.',
    connected: true,
  },
  {
    id: 'slack',
    name: 'Slack',
    emoji: '💬',
    tag: 'Mensajería',
    desc: 'Recibe notificaciones de actividad comercial directamente en tus canales de trabajo.',
    connected: false,
  },
  {
    id: 'zapier',
    name: 'Zapier',
    emoji: '⚡',
    tag: 'Automatización',
    desc: 'Crea automatizaciones entre SalesFlow y miles de aplicaciones externas.',
    connected: false,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    emoji: '📱',
    tag: 'Mensajería',
    desc: 'Registra conversaciones comerciales y facilita el seguimiento desde un solo lugar.',
    connected: false,
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    emoji: '🔶',
    tag: 'CRM Sync',
    desc: 'Importa o sincroniza contactos y oportunidades entre HubSpot y SalesFlow.',
    connected: false,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    emoji: '💳',
    tag: 'Pagos',
    desc: 'Relaciona pagos y transacciones con oportunidades cerradas dentro del CRM.',
    connected: false,
  },
  {
    id: 'notion',
    name: 'Notion',
    emoji: '📝',
    tag: 'Docs',
    desc: 'Adjunta documentación, notas comerciales y contexto operativo a cada cliente.',
    connected: false,
  },
  {
    id: 'zoom',
    name: 'Zoom',
    emoji: '🎥',
    tag: 'Videollamadas',
    desc: 'Agenda y lanza videollamadas desde el perfil del cliente o desde el pipeline.',
    connected: false,
  },
];

// -----------------------------------------------------------------------------
// Seed data
// -----------------------------------------------------------------------------

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

const seedClients = [
  {
    id: uid(),
    name: 'Valentina Ríos',
    company: 'Nexo Digital',
    email: 'v.rios@nexodigital.cl',
    phone: '+56 9 7123 4581',
    status: 'Propuesta',
    amount: 18500,
    notes: 'Interesada en automatización comercial y seguimiento de oportunidades.',
    createdAt: daysAgo(4),
  },
  {
    id: uid(),
    name: 'Andrés Castaño',
    company: 'Constructora Meridian',
    email: 'a.castano@meridian.co',
    phone: '+57 310 345 9012',
    status: 'Contactado',
    amount: 32000,
    notes: 'Busca una solución con foco en pipeline comercial y trazabilidad del equipo.',
    createdAt: daysAgo(7),
  },
  {
    id: uid(),
    name: 'Lucía Fontana',
    company: 'Estudio Fontana & Asociados',
    email: 'l.fontana@fontanaestudio.ar',
    phone: '+54 11 4023 5567',
    status: 'Cerrado',
    amount: 9200,
    notes: 'Contrato anual ya aprobado. Onboarding comercial planificado.',
    createdAt: daysAgo(12),
  },
  {
    id: uid(),
    name: 'Martín Solís',
    company: 'Grupo Solís Alimentos',
    email: 'm.solis@solisal.com',
    phone: '+52 33 8901 2234',
    status: 'Lead',
    amount: 14000,
    notes: 'Primer contacto pendiente. Llegó por descarga de material comercial.',
    createdAt: daysAgo(2),
  },
  {
    id: uid(),
    name: 'Isabel Correia',
    company: 'Porto Ventures',
    email: 'i.correia@portoventures.pt',
    phone: '+351 21 300 4478',
    status: 'Propuesta',
    amount: 27000,
    notes: 'Comparando proveedores. La decisión comercial se espera esta semana.',
    createdAt: daysAgo(9),
  },
  {
    id: uid(),
    name: 'Roberto Aguilar',
    company: 'LogiFreight',
    email: 'r.aguilar@logifreight.com',
    phone: '+52 55 6700 0091',
    status: 'Cerrado',
    amount: 45000,
    notes: 'Cliente estratégico. Negociación cerrada con ajuste comercial final.',
    createdAt: daysAgo(18),
  },
  {
    id: uid(),
    name: 'Camila Bravo',
    company: 'TechHive Labs',
    email: 'c.bravo@techhive.io',
    phone: '+56 9 8345 2210',
    status: 'Lead',
    amount: 6500,
    notes: 'Startup en crecimiento. Buen potencial de expansión a mediano plazo.',
    createdAt: daysAgo(1),
  },
  {
    id: uid(),
    name: 'Felipe Montoya',
    company: 'Clínica Integral Montoya',
    email: 'f.montoya@clinicamontoya.co',
    phone: '+57 304 604 8823',
    status: 'Contactado',
    amount: 11300,
    notes: 'Necesita integración operativa con su sistema actual de citas.',
    createdAt: daysAgo(5),
  },
];

// -----------------------------------------------------------------------------
// Storage
// -----------------------------------------------------------------------------

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.clients));
}

function loadFromStorage() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) return [...seedClients];

    const parsedData = JSON.parse(savedData);
    return Array.isArray(parsedData) ? parsedData : [...seedClients];
  } catch (error) {
    return [...seedClients];
  }
}

// -----------------------------------------------------------------------------
// DOM helpers
// -----------------------------------------------------------------------------

function $(selector) {
  return document.querySelector(selector);
}

function getById(id) {
  return document.getElementById(id);
}

// -----------------------------------------------------------------------------
// Utilities
// -----------------------------------------------------------------------------

function formatCurrency(value) {
  return '$' + Number(value || 0).toLocaleString();
}

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();
}

const avatarColors = ['a', 'b', 'c', 'd', 'e', 'f'];

function avatarColor(name) {
  let sum = 0;
  for (const char of name) {
    sum += char.charCodeAt(0);
  }
  return avatarColors[sum % avatarColors.length];
}

function badgeClass(status) {
  const classes = {
    Lead: 'lead',
    Contactado: 'contactado',
    Propuesta: 'propuesta',
    Cerrado: 'cerrado',
  };

  return classes[status] || 'lead';
}

function relativeDate(isoDate) {
  const diffDays = Math.floor((Date.now() - new Date(isoDate)) / 86400000);

  if (diffDays <= 0) return 'Hoy';
  if (diffDays === 1) return 'Ayer';
  return `Hace ${diffDays} días`;
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function showToast(message) {
  const previousToast = document.querySelector('.toast');
  if (previousToast) previousToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function getClientById(clientId) {
  return state.clients.find(client => client.id === clientId);
}

// -----------------------------------------------------------------------------
// Data filtering
// -----------------------------------------------------------------------------

function getVisibleClients() {
  const normalizedQuery = normalizeText(state.searchQuery);

  return state.clients.filter(client => {
    const matchesFilter =
      state.activeFilter === 'all' || client.status === state.activeFilter;

    if (!matchesFilter) return false;

    if (!normalizedQuery) return true;

    const haystack = normalizeText(
      `${client.name} ${client.company} ${client.email} ${client.phone} ${client.status} ${client.notes}`
    );

    return haystack.includes(normalizedQuery);
  });
}

// -----------------------------------------------------------------------------
// Dashboard
// -----------------------------------------------------------------------------

function updateDashboard() {
  getById('stat-total').textContent = state.clients.length;
  getById('stat-active').textContent = state.clients.filter(client => client.status !== 'Cerrado').length;
  getById('stat-closed').textContent = state.clients.filter(client => client.status === 'Cerrado').length;
  getById('stat-revenue').textContent = formatCurrency(
    state.clients.reduce((total, client) => total + Number(client.amount || 0), 0)
  );
}

function renderRecentTable() {
  const tbody = getById('recent-tbody');
  const recentClients = [...state.clients]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (!recentClients.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center;padding:24px;color:var(--text-muted);">
          Sin registros disponibles.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = recentClients
    .map(client => {
      return `
        <tr>
          <td>
            <div class="client-cell">
              <div class="client-initials" data-color="${avatarColor(client.name)}">${getInitials(client.name)}</div>
              <span class="client-name">${escapeHtml(client.name)}</span>
            </div>
          </td>
          <td class="cell-company">${escapeHtml(client.company)}</td>
          <td><span class="badge ${badgeClass(client.status)}">${escapeHtml(client.status)}</span></td>
          <td class="cell-amount">${formatCurrency(client.amount)}</td>
          <td>
            <button class="action-btn" type="button" data-action="goto-clients">
              Ver detalle
            </button>
          </td>
        </tr>
      `;
    })
    .join('');
}

// -----------------------------------------------------------------------------
// Clients table
// -----------------------------------------------------------------------------

function renderClientsTable() {
  const tbody = getById('clients-tbody');
  const counter = getById('client-count');
  const visibleClients = getVisibleClients();

  counter.textContent = `${visibleClients.length} registro${visibleClients.length !== 1 ? 's' : ''}`;

  if (!visibleClients.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center;padding:32px;color:var(--text-muted);">
          No hay clientes que coincidan con la vista actual.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = visibleClients
    .map(client => {
      return `
        <tr>
          <td>
            <div class="client-cell">
              <div class="client-initials" data-color="${avatarColor(client.name)}">${getInitials(client.name)}</div>
              <span class="client-name">${escapeHtml(client.name)}</span>
            </div>
          </td>
          <td class="cell-company">${escapeHtml(client.company)}</td>
          <td class="cell-email">${escapeHtml(client.email)}</td>
          <td style="color:var(--text-secondary);font-size:13px;">${escapeHtml(client.phone || '—')}</td>
          <td><span class="badge ${badgeClass(client.status)}">${escapeHtml(client.status)}</span></td>
          <td class="cell-amount">${formatCurrency(client.amount)}</td>
          <td>
            <div class="cell-actions">
              <button class="action-btn" type="button" data-action="edit-client" data-id="${client.id}">
                Editar
              </button>
              <button class="action-btn danger" type="button" data-action="delete-client" data-id="${client.id}">
                Eliminar
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

// -----------------------------------------------------------------------------
// Pipeline
// -----------------------------------------------------------------------------

function renderPipeline() {
  const container = getById('pipeline-summary');
  const totalValue = state.clients.reduce((sum, client) => sum + Number(client.amount || 0), 0);
  const closedCount = state.clients.filter(client => client.status === 'Cerrado').length;
  const winRate = state.clients.length ? Math.round((closedCount / state.clients.length) * 100) : 0;

  container.innerHTML = `
    <div class="pipeline-summary-card">
      <p class="ps-label">Total en pipeline</p>
      <p class="ps-value">${formatCurrency(totalValue)}</p>
    </div>
    <div class="pipeline-summary-card">
      <p class="ps-label">Oportunidades abiertas</p>
      <p class="ps-value">${state.clients.filter(client => client.status !== 'Cerrado').length}</p>
    </div>
    <div class="pipeline-summary-card">
      <p class="ps-label">Tasa de cierre</p>
      <p class="ps-value">${winRate}%</p>
    </div>
    <div class="pipeline-summary-card">
      <p class="ps-label">Valor promedio</p>
      <p class="ps-value">${state.clients.length ? formatCurrency(Math.round(totalValue / state.clients.length)) : '$0'}</p>
    </div>
  `;

  stages.forEach(stage => {
    const stageClients = state.clients.filter(client => client.status === stage);
    const stageValue = stageClients.reduce((sum, client) => sum + Number(client.amount || 0), 0);

    getById(`count-${stage}`).textContent = stageClients.length;
    getById(`value-${stage}`).textContent = formatCurrency(stageValue);

    const cardsContainer = getById(`cards-${stage}`);

    if (!stageClients.length) {
      cardsContainer.innerHTML = `<p class="pipeline-empty">Sin oportunidades</p>`;
      return;
    }

    cardsContainer.innerHTML = stageClients
      .map(client => {
        return `
          <div class="pipeline-card" data-action="edit-client" data-id="${client.id}" title="${escapeHtml(client.notes || '')}">
            <p class="card-name">${escapeHtml(client.name)}</p>
            <p class="card-company">${escapeHtml(client.company)}</p>
            <div class="card-footer">
              <span class="card-amount">${formatCurrency(client.amount)}</span>
              <span class="card-date">${relativeDate(client.createdAt)}</span>
            </div>
          </div>
        `;
      })
      .join('');
  });
}

// -----------------------------------------------------------------------------
// Integrations
// -----------------------------------------------------------------------------

function renderIntegrations() {
  const grid = getById('integrations-grid');
  const countEl = getById('integrations-connected-count');
  const connectedCount = integrations.filter(item => item.connected).length;

  countEl.textContent = `${connectedCount} conectada${connectedCount !== 1 ? 's' : ''}`;

  grid.innerHTML = integrations
    .map(item => {
      return `
        <div class="integration-card">
          <div class="integration-card-top">
            <div class="integration-logo">${item.emoji}</div>
            <div class="integration-connected-dot ${item.connected ? 'on' : ''}" title="${item.connected ? 'Conectado' : 'Sin conectar'}"></div>
          </div>
          <div>
            <p class="integration-name">${escapeHtml(item.name)}</p>
            <p class="integration-desc">${escapeHtml(item.desc)}</p>
          </div>
          <div class="integration-footer">
            <span class="integration-tag">${escapeHtml(item.tag)}</span>
            <button
              class="btn-connect ${item.connected ? 'connected' : ''}"
              type="button"
              data-action="toggle-integration"
              data-id="${item.id}"
            >
              ${item.connected ? 'Desconectar' : 'Conectar'}
            </button>
          </div>
        </div>
      `;
    })
    .join('');
}

// -----------------------------------------------------------------------------
// Global render
// -----------------------------------------------------------------------------

function renderAll() {
  updateDashboard();
  renderRecentTable();
  renderClientsTable();
  renderPipeline();
}

// -----------------------------------------------------------------------------
// CRUD
// -----------------------------------------------------------------------------

function addClient(data) {
  const newClient = {
    id: uid(),
    name: data.name.trim(),
    company: data.company.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    status: data.status,
    amount: Number(data.amount) || 0,
    notes: data.notes.trim(),
    createdAt: new Date().toISOString(),
  };

  state.clients.unshift(newClient);
  saveToStorage();
  renderAll();
  showToast(`Nuevo cliente agregado al pipeline.`);
}

function updateClient(clientId, data) {
  const clientIndex = state.clients.findIndex(client => client.id === clientId);
  if (clientIndex === -1) return;

  state.clients[clientIndex] = {
    ...state.clients[clientIndex],
    name: data.name.trim(),
    company: data.company.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    status: data.status,
    amount: Number(data.amount) || 0,
    notes: data.notes.trim(),
  };

  saveToStorage();
  renderAll();
  showToast(`Cliente actualizado correctamente.`);
}

function deleteClient(clientId) {
  const client = getClientById(clientId);
  if (!client) return;

  const confirmed = window.confirm(`¿Eliminar a ${client.name} del directorio?`);
  if (!confirmed) return;

  state.clients = state.clients.filter(item => item.id !== clientId);
  saveToStorage();
  renderAll();
  showToast(`Cliente eliminado del directorio.`);
}

// -----------------------------------------------------------------------------
// Modal
// -----------------------------------------------------------------------------

function resetModalContent() {
  getById('client-form').reset();
  state.editingId = null;
  $('.modal-title').textContent = 'Nuevo cliente';
  $('.modal-subtitle').textContent = 'Completa los datos del nuevo contacto comercial';
  $('#client-form .btn-primary').textContent = 'Guardar cliente';
}

function openModal() {
  resetModalContent();
  getById('modal-overlay').classList.add('open');
  getById('f-name').focus();
}

function openEditModal(clientId) {
  const client = getClientById(clientId);
  if (!client) return;

  state.editingId = clientId;

  $('.modal-title').textContent = 'Editar cliente';
  $('.modal-subtitle').textContent = `Actualiza la información de ${client.name}`;
  $('#client-form .btn-primary').textContent = 'Guardar cambios';

  getById('f-name').value = client.name;
  getById('f-company').value = client.company;
  getById('f-email').value = client.email;
  getById('f-phone').value = client.phone;
  getById('f-status').value = client.status;
  getById('f-amount').value = client.amount;
  getById('f-notes').value = client.notes;

  getById('modal-overlay').classList.add('open');
  getById('f-name').focus();
}

function closeModal() {
  getById('modal-overlay').classList.remove('open');
  resetModalContent();
}

function getFormData() {
  return {
    name: getById('f-name').value,
    company: getById('f-company').value,
    email: getById('f-email').value,
    phone: getById('f-phone').value,
    status: getById('f-status').value,
    amount: getById('f-amount').value,
    notes: getById('f-notes').value,
  };
}

function validateClientForm(data) {
  if (!data.name.trim() || !data.company.trim() || !data.email.trim() || !data.status) {
    showToast('Completa los campos obligatorios.');
    return false;
  }

  return true;
}

// -----------------------------------------------------------------------------
// Navigation
// -----------------------------------------------------------------------------

const viewMeta = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Visión general del rendimiento comercial',
  },
  clients: {
    title: 'Clientes',
    subtitle: 'Gestión del directorio comercial',
  },
  pipeline: {
    title: 'Pipeline',
    subtitle: 'Seguimiento por etapa de venta',
  },
  profile: {
    title: 'Mi perfil',
    subtitle: 'Configuración de cuenta y preferencias',
  },
  integrations: {
    title: 'Integraciones',
    subtitle: 'Conecta tus herramientas de trabajo',
  },
};

function navigateTo(viewKey) {
  if (!viewMeta[viewKey]) return;

  state.currentView = viewKey;

  document.querySelectorAll('.nav-item[data-view]').forEach(item => {
    item.classList.toggle('active', item.dataset.view === viewKey);
  });

  document.querySelectorAll('.view').forEach(view => {
    view.classList.toggle('active', view.id === `view-${viewKey}`);
  });

  getById('page-title').textContent = viewMeta[viewKey].title;
  getById('page-subtitle').textContent = viewMeta[viewKey].subtitle;

  if (viewKey === 'dashboard') {
    updateDashboard();
    renderRecentTable();
  }

  if (viewKey === 'clients') {
    renderClientsTable();
  }

  if (viewKey === 'pipeline') {
    renderPipeline();
  }

  if (viewKey === 'integrations') {
    renderIntegrations();
  }
}

// -----------------------------------------------------------------------------
// Event delegation
// -----------------------------------------------------------------------------

function handleDocumentClick(event) {
  const trigger = event.target.closest('[data-action]');
  if (!trigger) return;

  const { action, id } = trigger.dataset;

  if (action === 'goto-clients') {
    navigateTo('clients');
    return;
  }

  if (action === 'edit-client') {
    openEditModal(id);
    return;
  }

  if (action === 'delete-client') {
    deleteClient(id);
    return;
  }

  if (action === 'toggle-integration') {
    const integration = integrations.find(item => item.id === id);
    if (!integration) return;

    integration.connected = !integration.connected;
    renderIntegrations();
    showToast(
      integration.connected
        ? `${integration.name} conectado correctamente.`
        : `${integration.name} desconectado.`
    );
  }
}

// -----------------------------------------------------------------------------
// Events
// -----------------------------------------------------------------------------

function bindEvents() {
  document.querySelectorAll('.nav-item[data-view]').forEach(item => {
    item.addEventListener('click', event => {
      event.preventDefault();
      navigateTo(item.dataset.view);
    });
  });

  document.querySelectorAll('.link-action[data-view]').forEach(item => {
    item.addEventListener('click', event => {
      event.preventDefault();
      navigateTo(item.dataset.view);
    });
  });

  document.addEventListener('click', handleDocumentClick);

  getById('btn-open-modal').addEventListener('click', openModal);
  getById('modal-close').addEventListener('click', closeModal);
  getById('btn-cancel').addEventListener('click', closeModal);

  getById('modal-overlay').addEventListener('click', event => {
    if (event.target === getById('modal-overlay')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  getById('client-form').addEventListener('submit', event => {
    event.preventDefault();

    const formData = getFormData();
    if (!validateClientForm(formData)) return;

    if (state.editingId) {
      updateClient(state.editingId, formData);
    } else {
      addClient(formData);
    }

    closeModal();
  });

  getById('filter-tabs').addEventListener('click', event => {
    const tab = event.target.closest('.filter-tab');
    if (!tab) return;

    document.querySelectorAll('.filter-tab').forEach(item => {
      item.classList.remove('active');
    });

    tab.classList.add('active');
    state.activeFilter = tab.dataset.filter;
    renderClientsTable();
  });

  getById('search-input').addEventListener('input', event => {
    state.searchQuery = event.target.value.trim();

    if (state.currentView !== 'clients') {
      navigateTo('clients');
    } else {
      renderClientsTable();
    }
  });

  getById('btn-save-profile')?.addEventListener('click', () => {
    const name = getById('pf-name').value.trim();
    const lastName = getById('pf-lastname').value.trim();

    if (!name || !lastName) {
      showToast('El nombre y apellido no pueden estar vacíos.');
      return;
    }

    showToast(`Perfil actualizado correctamente.`);
  });

  getById('btn-change-pass')?.addEventListener('click', () => {
    const currentPassword = getById('pf-pass-current').value;
    const newPassword = getById('pf-pass-new').value;
    const confirmPassword = getById('pf-pass-confirm').value;

    if (!currentPassword || !newPassword || !confirmPassword) {
      showToast('Completa todos los campos de contraseña.');
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast('Las contraseñas no coinciden.');
      return;
    }

    if (newPassword.length < 8) {
      showToast('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    getById('pf-pass-current').value = '';
    getById('pf-pass-new').value = '';
    getById('pf-pass-confirm').value = '';

    showToast('Contraseña actualizada correctamente.');
  });
}

// -----------------------------------------------------------------------------
// Init
// -----------------------------------------------------------------------------

function init() {
  state.clients = loadFromStorage();
  renderAll();
  renderIntegrations();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);