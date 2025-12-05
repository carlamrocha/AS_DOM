
const taskForm = document.getElementById('task-form');
const taskNameInput = document.getElementById('task-name');
const pendingList = document.getElementById('pending-list');
const completedList = document.getElementById('completed-list');

const tagInput = document.getElementById('tag-input');
const tagsPreview = document.getElementById('tags-preview');

let tags = [];

window.addEventListener('DOMContentLoaded', () => {
  const welcomeModalEl = document.getElementById('welcomeModal');
  const welcomeModal = new bootstrap.Modal(welcomeModalEl);
  welcomeModal.show();

  const nameForm = document.getElementById('name-form');
  const usernameInput = document.getElementById('username');
  const welcomeMessage = document.getElementById('welcome-message');
  const messageText = document.getElementById('message-text');

  nameForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = usernameInput.value.trim();
    if (!name) return;
    
    // Personaliza a mensagem
    messageText.textContent = `Olá ${name}! Hoje é um ótimo dia para ser produtivo(a)! 💪 Adicione suas tarefas e organize suas prioridades!`;

    // Esconde o formulário e mostra a mensagem
    nameForm.classList.add('d-none');
    welcomeMessage.classList.remove('d-none');
  });
});

function pickTagColor(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = text.charCodeAt(i) + ((hash << 5) - hash);
  const h = Math.abs(hash) % 360;
  return `hsl(${h} 70% 50%)`;
}

function renderTagsPreview() {
  tagsPreview.innerHTML = '';
  tags.forEach((t, i) => {
    const span = document.createElement('span');
    span.className = 'tag-chip';
    span.style.background = pickTagColor(t);
    span.textContent = t;
    const removeBtn = document.createElement('span');
    removeBtn.className = 'remove-tag';
    removeBtn.textContent = '✕';
    removeBtn.addEventListener('click', () => { tags.splice(i,1); renderTagsPreview(); });
    span.appendChild(removeBtn);
    tagsPreview.appendChild(span);
  });
}

tagInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const val = tagInput.value.trim();
    if(val && !tags.includes(val)) tags.push(val);
    tagInput.value='';
    renderTagsPreview();
  }
});

function getPriority() {
  return document.querySelector('input[name="priority"]:checked').value;
}

function createTaskItem(name, priority, taskTags=[]) {
  const li = document.createElement('li');
  li.className = 'list-group-item task-item';

  const leftDiv = document.createElement('div');
  leftDiv.className = 'd-flex flex-column';

  const titleDiv = document.createElement('strong');
  titleDiv.textContent = name;
  leftDiv.appendChild(titleDiv);

  const badge = document.createElement('span');
  badge.className = 'badge';
  if(priority==='alta') badge.classList.add('bg-danger');
  else if(priority==='media') badge.classList.add('bg-warning','text-dark');
  else badge.classList.add('bg-success');
  badge.textContent = priority==='alta'?'Alta':priority==='media'?'Média':'Baixa';
  leftDiv.appendChild(badge);

  // Tags
  if(taskTags.length){
    const tagDiv = document.createElement('div');
    tagDiv.className = 'mt-1';
    taskTags.forEach(t=>{
      const span = document.createElement('span');
      span.className='tag-chip';
      span.style.background = pickTagColor(t);
      span.textContent = t;
      tagDiv.appendChild(span);
    });
    leftDiv.appendChild(tagDiv);
  }

  li.appendChild(leftDiv);

  const actionsDiv = document.createElement('div');
  actionsDiv.className='d-flex gap-2';

  const completeBtn = document.createElement('button');
  completeBtn.className='btn btn-success btn-sm';
  completeBtn.textContent='Concluir';
  completeBtn.addEventListener('click', ()=>markCompleted(li,name,priority,taskTags));

  const deleteBtn = document.createElement('button');
  deleteBtn.className='btn btn-danger btn-sm';
  deleteBtn.textContent='Excluir';
  deleteBtn.addEventListener('click', ()=>li.remove());

  actionsDiv.appendChild(completeBtn);
  actionsDiv.appendChild(deleteBtn);

  li.appendChild(actionsDiv);

  return li;
}

function markCompleted(li,name,priority,taskTags){
  li.remove();
  const completedLi = document.createElement('li');
  completedLi.className='list-group-item completed-item d-flex justify-content-between align-items-start flex-column';

  const leftDiv = document.createElement('div');
  leftDiv.className='d-flex flex-column';
  const titleDiv = document.createElement('strong');
  titleDiv.textContent=name;
  leftDiv.appendChild(titleDiv);

  const badge = document.createElement('span');
  badge.className='badge';
  if(priority==='alta') badge.classList.add('bg-danger');
  else if(priority==='media') badge.classList.add('bg-warning','text-dark');
  else badge.classList.add('bg-success');
  badge.textContent = priority==='alta'?'Alta':priority==='media'?'Média':'Baixa';
  leftDiv.appendChild(badge);

  if(taskTags.length){
    const tagDiv=document.createElement('div');
    tagDiv.className='mt-1';
    taskTags.forEach(t=>{
      const span=document.createElement('span');
      span.className='tag-chip';
      span.style.background = pickTagColor(t);
      span.textContent=t;
      tagDiv.appendChild(span);
    });
    leftDiv.appendChild(tagDiv);
  }

  const datetimeDiv=document.createElement('small');
  datetimeDiv.textContent=`Concluída em ${new Date().toLocaleString('pt-BR')}`;
  leftDiv.appendChild(datetimeDiv);

  completedLi.appendChild(leftDiv);

  const removeBtn = document.createElement('button');
  removeBtn.className='btn btn-secondary btn-sm mt-2';
  removeBtn.textContent='Remover';
  removeBtn.addEventListener('click', ()=>completedLi.remove());
  completedLi.appendChild(removeBtn);

  completedList.prepend(completedLi);
}

taskForm.addEventListener('submit', e=>{
  e.preventDefault();
  const name = taskNameInput.value.trim();
  if(!name) return;
  const priority=getPriority();
  pendingList.appendChild(createTaskItem(name,priority,[...tags]));
  taskNameInput.value='';
  tags=[];
  renderTagsPreview();
});