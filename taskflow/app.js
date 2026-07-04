const state = {
  currentRole: 'Administrador',
  notifications: [
    'Nova tarefa atribuída a você: Revisar Fluxo de UX.',
    'Comentário recebido em Bug Report #402.',
    'Relatório mensal enviado pela equipe.'
  ],
  company: {
    name: 'TaskFlow Remote HQ',
    teamSize: '11 - 50 pessoas',
    email: 'admin@taskflow.com'
  },
  members: [
    { name: 'Beatriz Souza', email: 'beatriz.s@taskflow.com', department: 'Design', role: 'Gerente', status: 'Ativo', joined: '2 dias', avatar: 'BS' },
    { name: 'Carlos Eduardo', email: 'carlos.edu@taskflow.com', department: 'Engineering', role: 'Administrador', status: 'Ativo', avatar: 'CE' },
    { name: 'Daniela Mendes', email: 'daniela.m@taskflow.com', department: 'Marketing', role: 'Líder', status: 'Ativo', avatar: 'DM' },
    { name: 'Fernando Costa', email: 'fernando.c@taskflow.com', department: 'Product', role: 'Membro', status: 'Pendente', avatar: 'FC' }
  ],
  tasks: [
    { id: 'TF-1024', title: 'Arquitetura de Banco de Dados', column: 'A Fazer', priority: 'Alta', due: '24 Out', dueState: 'Esta semana', assignees: ['BS', 'CE'], comments: 2, attachments: 1, tags: ['Backend', 'Sprint 12'], department: 'Engineering', status: 'Aberta', overdue: false },
    { id: 'TF-1025', title: 'Design System - Componentes UI', column: 'A Fazer', priority: 'Média', due: '28 Out', dueState: 'Esta semana', assignees: ['DM'], comments: 1, attachments: 0, tags: ['UI/UX'], department: 'Design', status: 'Em andamento', overdue: false },
    { id: 'TF-2044', title: 'Configuração do Pipeline CI/CD', column: 'Em Progresso', priority: 'Baixa', due: 'Hoje', dueState: 'Hoje', assignees: ['CE'], comments: 5, attachments: 2, tags: ['DevOps'], department: 'Engineering', status: 'Em execução', overdue: false, urgent: true },
    { id: 'TF-3050', title: 'Documentação de API Externa', column: 'Em Revisão', priority: 'Média', due: '22 Out', dueState: 'Vencido', assignees: ['BS'], comments: 0, attachments: 3, tags: ['Docs'], department: 'Product', status: 'Revisão', overdue: true },
    { id: 'TF-4001', title: 'Integração de Notificações', column: 'A Fazer', priority: 'Alta', due: 'Hoje', dueState: 'Hoje', assignees: ['FC'], comments: 3, attachments: 1, tags: ['Alertas'], department: 'Operations', status: 'Aberta', overdue: false },
    { id: 'TF-5002', title: 'Melhoria do Dashboard', column: 'Em Progresso', priority: 'Média', due: 'Esta semana', dueState: 'Esta semana', assignees: ['DM', 'BS'], comments: 4, attachments: 2, tags: ['Analytics'], department: 'Product', status: 'Em andamento', overdue: false }
  ],
  activities: [
    { user: 'João Silva', action: 'atribuiu', target: 'Design System Update', time: 'Há 10 minutos' },
    { user: 'Maria Costa', action: 'comentou em', target: 'Bug Report #402', time: 'Há 45 minutos' },
    { user: 'Sistema', action: 'enviou o relatório mensal de desempenho', target: '', time: 'Há 2 horas' },
    { user: 'Ricardo Paz', action: 'concluiu a tarefa', target: 'API Documentation', time: 'Há 4 horas' },
    { user: 'Equipe Ops', action: 'adicionou 2 novos membros ao projeto', target: '', time: 'Ontem' }
  ],
  today: [
    { title: 'Revisar Fluxo de UX', time: '14:00', priority: 'Alta', done: false },
    { title: 'Mockup do Dashboard', time: '16:30', priority: 'Média', done: false },
    { title: 'Daily Scrum', time: 'Concluído', priority: 'Baixa', done: true }
  ]
};

const roleSelect = document.getElementById('roleSelect');
const toast = document.getElementById('toast');
const notifyDot = document.getElementById('notifyDot');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}

function switchView(viewName) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.toggle('active', view.dataset.section === viewName);
  });
  document.querySelectorAll('[data-view], .tab-link').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
}

function getAssigneeOptions() {
  return ['Todos', ...new Set(state.members.map(m => m.name))];
}

function renderAssigneeFilter() {
  const select = document.getElementById('assigneeFilter');
  select.innerHTML = ['Todos', ...state.members.map(m => m.name)].map(item => `<option value="${item}">${item}</option>`).join('');
}

function renderTagFilter() {
  const select = document.getElementById('tagFilter');
  const tags = new Set(['Todas']);
  state.tasks.flatMap(t => t.tags).forEach(t => tags.add(t));
  select.innerHTML = Array.from(tags).map(item => `<option value="${item}">${item}</option>`).join('');
}

function renderStatusAndDepartmentFilters() {
  const statusSelect = document.getElementById('statusFilter');
  const departmentSelect = document.getElementById('departmentFilter');
  const statuses = ['Todos', ...new Set(state.tasks.map(t => t.status))];
  const departments = ['Todos', ...new Set(state.tasks.map(t => t.department))];
  statusSelect.innerHTML = statuses.map(item => `<option value="${item}">${item}</option>`).join('');
  departmentSelect.innerHTML = departments.map(item => `<option value="${item}">${item}</option>`).join('');
}

function renderDashboard() {
  const metrics = [
    { label: 'Tarefas Concluídas', value: '124', meta: '+12%', tone: 'good' },
    { label: 'Pendentes', value: '28', meta: '+5%', tone: 'bad' },
    { label: 'Taxa de Eficiência', value: '94.2%', meta: 'Meta: 90%', tone: 'good' },
    { label: 'Carga da Equipe', value: 'Otimizada', meta: 'Equilibrada', tone: 'warn' }
  ];
  document.getElementById('metricGrid').innerHTML = metrics.map(card => `
    <article class="card metric-card">
      <div class="metric-meta">
        <span class="metric-pill ${card.tone}">${card.meta}</span>
      </div>
      <div>
        <p>${card.label}</p>
        <strong>${card.value}</strong>
      </div>
    </article>
  `).join('');

  const bars = [40, 65, 55, 80, 45, 90, 70];
  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  document.getElementById('barChart').innerHTML = bars.map(h => `<div class="bar" style="height:${h}%"></div>`).join('');
  document.getElementById('barChart').insertAdjacentHTML('afterend', `<div class="bar-labels">${days.map(d => `<span>${d}</span>`).join('')}</div>`);

  document.getElementById('activityList').innerHTML = state.activities.map(item => `
    <div class="activity-item">
      <div class="bubble">${item.user.slice(0, 2).toUpperCase()}</div>
      <div class="activity-copy">
        <p><strong>${item.user}</strong> ${item.action} ${item.target ? `<span style="color:var(--primary)">${item.target}</span>` : ''}.</p>
        <small>${item.time}</small>
      </div>
    </div>
  `).join('');

  document.getElementById('todayTasks').innerHTML = state.today.map(item => `
    <label class="todo-item ${item.done ? 'done' : ''}">
      <input type="checkbox" ${item.done ? 'checked' : ''} />
      <div style="flex:1">
        <p>${item.title}</p>
        <small>${item.time}</small>
      </div>
      <span class="pill ${item.priority === 'Alta' ? 'danger' : ''}">${item.priority}</span>
    </label>
  `).join('');
}

function renderTeam() {
  const summary = [
    { label: 'Total Members', value: String(state.members.length), meta: 'Equipe' },
    { label: 'Admins', value: String(state.members.filter(m => m.role === 'Administrador').length), meta: 'Acesso' },
    { label: 'Pending Invites', value: String(state.members.filter(m => m.status === 'Pendente').length), meta: 'Convites' },
    { label: 'Departments', value: String(new Set(state.members.map(m => m.department)).size), meta: 'Áreas' }
  ];
  document.getElementById('teamMetrics').innerHTML = summary.map(item => `
    <article class="card metric-card">
      <div class="metric-meta"><span class="metric-pill good">${item.meta}</span></div>
      <div><p>${item.label}</p><strong>${item.value}</strong></div>
    </article>
  `).join('');

  document.getElementById('teamTable').innerHTML = state.members.map(member => `
    <tr>
      <td><div class="member"><div class="member-photo">${member.avatar}</div><div><div>${member.name}</div><small style="color:var(--muted)">Joined ${member.joined || 'recently'}</small></div></div></td>
      <td>${member.email}</td>
      <td><span class="pill" style="background:#f0eefc;color:var(--text)">${member.department}</span></td>
      <td><select data-role="${member.name}">${['Administrador', 'Gerente', 'Líder', 'Membro'].map(role => `<option ${role === member.role ? 'selected' : ''}>${role}</option>`).join('')}</select></td>
      <td><span class="status ${member.status === 'Pendente' ? 'pending' : ''}">${member.status}</span></td>
      <td class="right"><button class="icon-btn"><span class="material-symbols-outlined">more_vert</span></button></td>
    </tr>
  `).join('');
}

function taskMatches(task) {
  const title = document.getElementById('titleFilter').value.trim().toLowerCase();
  const assignee = document.getElementById('assigneeFilter').value;
  const priority = document.getElementById('priorityFilter').value;
  const status = document.getElementById('statusFilter').value;
  const due = document.getElementById('dueFilter').value;
  const tag = document.getElementById('tagFilter').value;
  const department = document.getElementById('departmentFilter').value;
  const memberLookup = state.members.reduce((acc, m) => ({ ...acc, [m.avatar]: m.name }), {});
  const taskAssignees = task.assignees.map(a => memberLookup[a] || a);
  return (
    (!title || task.title.toLowerCase().includes(title)) &&
    (assignee === 'Todos' || taskAssignees.includes(assignee)) &&
    (priority === 'Todas' || task.priority === priority) &&
    (status === 'Todos' || task.status === status) &&
    (due === 'Qualquer' || task.dueState === due) &&
    (tag === 'Todas' || task.tags.includes(tag)) &&
    (department === 'Todos' || task.department === department)
  );
}

function renderTasks() {
  const columns = ['A Fazer', 'Em Progresso', 'Em Revisão'];
  const lookup = state.members.reduce((acc, member) => ({ ...acc, [member.avatar]: member.name }), {});
  const filtered = state.tasks.filter(taskMatches);

  document.getElementById('kanbanBoard').innerHTML = columns.map(column => {
    const tasks = filtered.filter(task => task.column === column);
    return `
      <div class="kanban-col">
        <div class="kanban-head">
          <h3>${column}</h3>
          <span class="count">${tasks.length}</span>
        </div>
        ${tasks.map(task => `
          <article class="task-card ${task.priority.toLowerCase()}" data-task="${task.id}">
            <div class="task-top">
              <span class="tag ${task.priority.toLowerCase()}">${task.priority}</span>
              <button class="icon-btn task-action"><span class="material-symbols-outlined">more_horiz</span></button>
            </div>
            <h4 class="task-title">${task.title}</h4>
            <div class="task-meta">
              <span><span class="material-symbols-outlined" style="font-size:18px">event</span> ${task.due}</span>
              <span class="task-assignees">${task.assignees.map(id => `<span class="avatar avatar-xs">${id}</span>`).join('')}</span>
            </div>
            <div class="task-footer">
              <div class="task-stats">
                <span><span class="material-symbols-outlined" style="font-size:16px">chat_bubble</span> ${task.comments}</span>
                <span><span class="material-symbols-outlined" style="font-size:16px">attach_file</span> ${task.attachments}</span>
              </div>
              <button class="secondary-btn small open-details" data-taskid="${task.id}">Detalhes</button>
            </div>
          </article>
        `).join('')}
        <button class="dashed-btn" data-create-column="${column}">+ Adicionar Tarefa</button>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.open-details').forEach(btn => {
    btn.addEventListener('click', () => openTaskDetails(btn.dataset.taskid));
  });
  document.querySelectorAll('[data-create-column]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(`Nova tarefa na coluna "${btn.dataset.createColumn}"`);
    });
  });
}

function openTaskDetails(taskId) {
  const task = state.tasks.find(t => t.id === taskId);
  if (!task) return;
  switchView('activity');
  document.getElementById('activityStream').innerHTML = `
    <div class="card" style="padding:22px">
      <div class="page-head" style="margin-bottom:14px">
        <div>
          <h2 style="margin:0">${task.title}</h2>
          <p>${task.id} • ${task.department}</p>
        </div>
        <button class="primary-btn" style="width:auto">Save Changes</button>
      </div>
      <div class="settings-grid" style="grid-template-columns: 1fr 1fr;">
        <div class="card" style="padding:18px; box-shadow:none">
          <label>Status</label>
          <select><option>${task.status}</option><option>Em andamento</option><option>Revisão</option><option>Concluído</option></select>
        </div>
        <div class="card" style="padding:18px; box-shadow:none">
          <label>Prazo</label>
          <input value="${task.due}" />
        </div>
      </div>
      <p style="line-height:1.7;color:var(--muted)">Esta área simula a tela de detalhes com comentários, anexos e edição inline.</p>
    </div>
  `;
}

function updateNotifications() {
  notifyDot.classList.toggle('show', state.notifications.length > 0);
}

document.querySelectorAll('[data-view]').forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

document.querySelectorAll('[data-jump]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector(`[data-section="${btn.dataset.jump}"]`).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

roleSelect.addEventListener('change', () => {
  state.currentRole = roleSelect.value;
  showToast(`Perfil alterado para ${state.currentRole}`);
});

document.getElementById('globalSearch').addEventListener('input', (e) => {
  const term = e.target.value.trim().toLowerCase();
  if (!term) return;
  const firstMatch = state.tasks.find(task => task.title.toLowerCase().includes(term));
  if (firstMatch) {
    showToast(`Encontrado: ${firstMatch.title}`);
    switchView('tasks');
    document.getElementById('titleFilter').value = firstMatch.title;
    renderTasks();
  }
});

['titleFilter', 'assigneeFilter', 'priorityFilter', 'dueFilter', 'tagFilter'].forEach(id => {
  document.getElementById(id).addEventListener('change', renderTasks);
  document.getElementById(id).addEventListener('input', renderTasks);
});

document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();
  state.company = {
    name: document.getElementById('companyName').value,
    teamSize: document.getElementById('companySize').value,
    email: document.getElementById('signupEmail').value
  };
  showToast(`Empresa ${state.company.name} cadastrada com sucesso`);
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast(`Login realizado para ${document.getElementById('loginEmail').value}`);
  switchView('dashboard');
});

document.getElementById('quickCreate').addEventListener('click', () => {
  showToast('Abrindo criação rápida de tarefa');
  switchView('tasks');
});

document.getElementById('inviteTeamBtn').addEventListener('click', () => showToast('Convite de membro enviado'));
document.getElementById('quickInvite').addEventListener('click', () => showToast('Convite de equipe aberto'));
document.getElementById('notifyBtn').addEventListener('click', () => showToast(state.notifications[0] || 'Sem novas notificações'));

document.getElementById('rangeFilter').addEventListener('change', () => {
  showToast('Período do dashboard atualizado');
});

renderAssigneeFilter();
renderTagFilter();
renderStatusAndDepartmentFilters();
renderDashboard();
renderTeam();
renderTasks();
updateNotifications();
switchView('dashboard');
