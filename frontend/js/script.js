const TASKS_ENDPOINT = 'http://localhost:3333/tasks'

const tbody = document.querySelector('tbody');
const addForm = document.querySelector('.add-form');
const inputTask = document.querySelector('.input-task');

const fetchTasks = async () => {
  const response = await fetch(TASKS_ENDPOINT);
  const tasks = await response.json();
  return tasks;
}

const addTask = async (event) => {
  event.preventDefault();
  const task = { title: inputTask.value };

  await fetch(TASKS_ENDPOINT, {
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });

  inputTask.value = '';
  loadTasks();
};

const createElement = (tag, innerText = '', innerHTML = '') => {
  const element = document.createElement(tag);
  
  if (innerText) {
    element.innerText = innerText;
  }

  if (innerHTML) {
    element.innerHTML = innerHTML;
  }

  return element;
}

const createSelect = (value) => {
  const options = `
    <option value="pendente">Pendente</option>
    <option value="em andamento">Em Andamento</option>         
    <option value="concluída">Concluída</option>                     
  `;  
  const select = createElement('select', '', options);

  select.value = value;

  return select;
}

const createRow = (task) => {

  const { id, title, created_at, status } = task;
    
  const tr = createElement('tr');
  const tdTitle = createElement('td', title);
  const tdCreatedAt = createElement('td', created_at);
  const tdStatus = createElement('td');
  const tdActions = createElement('td');

  const select = createSelect(status);

  const editButton = createElement('button', '', '<span class="material-symbols-outlined">edit</span>');

  const deleteButton = createElement('button', '', '<span class="material-symbols-outlined">delete</span>');

  editButton.classList.add('btn-action');
  deleteButton.classList.add('btn-action');

  tdStatus.appendChild(select);

  tdActions.appendChild(editButton);
  tdActions.appendChild(deleteButton);

  tr.appendChild(tdTitle);
  tr.appendChild(tdCreatedAt);
  tr.appendChild(tdStatus);
  tr.appendChild(tdActions);

  return tr;

}

const loadTasks = async (params) => {
  const tasks = await fetchTasks();

  tasks.forEach((task) => {
    const tr = createRow(task);

    tbody.appendChild(tr)

  });


}

addForm.addEventListener('submit', addTask)
loadTasks();



