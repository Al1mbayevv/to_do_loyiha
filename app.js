    const todos = [
      { title: "Karate", done: false },
      { title: "Futbol", done: false },
      { title: "Basketball", done: false }
    ];

    const todoList = document.getElementById('todo-list');
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');

    function renderTodos() {
      todoList.innerHTML = '';
      todos.forEach((t, idx) => {
        const div = document.createElement('div');
        div.className = 'todo-item';

        const span = document.createElement('span');
        span.className = 'todo-text' + (t.done ? ' done' : '');
        span.textContent = t.title;

        const doneBtn = document.createElement('button');
        doneBtn.className = 'btn-done';
        doneBtn.textContent = 'Tayyor';
        doneBtn.onclick = () => {
          t.done = !t.done;
          renderTodos();
        };

        const editBtn = document.createElement('button');
        editBtn.className = 'btn-edit';
        editBtn.textContent = 'Tahrirlash';
        editBtn.onclick = () => {
          const newTitle = prompt("Yangi matnni kiriting:", t.title);
          if (newTitle && newTitle.trim() !== "") {
            t.title = newTitle.trim();
            renderTodos();
          }
        };

        const delBtn = document.createElement('button');
        delBtn.className = 'btn-delete';
        delBtn.textContent = 'Ayirish';
        delBtn.onclick = () => {
          todos.splice(idx, 1);
          renderTodos();
        };

        div.appendChild(span);
        div.appendChild(doneBtn);
        div.appendChild(editBtn);
        div.appendChild(delBtn);
        todoList.appendChild(div);
      });
    }

    addBtn.addEventListener('click', () => {
      const value = input.value.trim();
      if (value) {
        todos.push({ title: value, done: false });
        input.value = '';
        renderTodos();
      } else {
        alert('Yozing!');
      }
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        addBtn.click();
      }
    });

    renderTodos();