const TAG_COLORS = {
  blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200',
  green: 'bg-green-100 text-green-700 dark:bg-green-900/60 dark:text-green-200',
  red: 'bg-red-100 text-red-700 dark:bg-red-900/60 dark:text-red-200',
  yellow: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/60 dark:text-yellow-200',
  purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-200'
};
const SWATCH_HEX = { blue: '#3b82f6', green: '#22c55e', red: '#ef4444', yellow: '#eab308', purple: '#a855f7' };
const APP_SIGNATURE = "StickyNotesKanban";

let state = {
  columns: {
    'col-1': { title: 'To Do', cards: [], collapsed: false },
    'col-2': { title: 'In Progress', cards: [], collapsed: false },
    'col-3': { title: 'Review', cards: [], collapsed: false },
    'col-4': { title: 'Done', cards: [], collapsed: false }
  },
  availableTags: [{ name: 'Urgent', color: 'red' }, { name: 'Review', color: 'purple' }],
  selectedTagColor: 'blue',
  searchQuery: ""
};

let draggedCardInfo = null;
let cardToDeleteInfo = null;

function getBoardName() {
  const params = new URLSearchParams(window.location.search);
  return params.get('board') || 'default';
}
const STORAGE_KEY = `kanbanData_${getBoardName()}`;

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, app: APP_SIGNATURE })); }

function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const data = JSON.parse(saved);
    if (data.columns && !data.columns['col-1'].cards) {
      Object.keys(data.columns).forEach(id => {
        state.columns[id] = {
          title: data.titles ? data.titles[id] : state.columns[id].title,
          cards: data.columns[id] || [],
          collapsed: data.collapsed ? data.collapsed[id] : false
        };
      });
      state.availableTags = data.availableTags || state.availableTags;
    } else { state = { ...state, ...data }; }
  } else {
    state.columns['col-1'].cards.push({ text: "**Welcome!**\n- [ ] Checkbox example\n- [x] Done example", tags: [] });
  }
  renderBoard();
  renderSettingsTags();
  initSettingsColorPicker();
}

function renderBoard() {
  const container = document.getElementById('board-container');
  container.innerHTML = '';
  Object.keys(state.columns).forEach(colId => {
    const col = state.columns[colId];
    const colDiv = document.createElement('div');
    colDiv.className = `column-container flex-1 flex flex-col bg-gray-50 dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 h-full ${col.collapsed ? 'collapsed' : ''}`;
    colDiv.innerHTML = `
      <div class="header-wrapper p-3 font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-800 flex justify-center items-center relative">
        <button class="toggle-btn absolute left-3 hover:text-brand-blue transition-colors">
          <i class="fa-solid ${col.collapsed ? 'fa-chevron-right' : 'fa-chevron-down'} text-[10px] toggle-icon"></i>
        </button>
        <span class="rotated-text cursor-pointer text-sm column-title">${col.title}</span>
        <span class="absolute right-3 text-[10px] bg-gray-200 dark:bg-gray-800 px-2 py-0.5 rounded-full count-badge">${col.cards.length}</span>
      </div>
      <div class="kanban-col flex-1 p-2 overflow-y-auto space-y-2" id="${colId}"></div>`;

    colDiv.querySelector('.toggle-btn').onclick = () => { col.collapsed = !col.collapsed; save(); renderBoard(); };

    colDiv.querySelector('.column-title').ondblclick = (e) => {
      const span = e.target;
      const input = document.createElement('input');
      input.className = "title-input font-semibold text-sm";
      input.value = col.title;
      span.replaceWith(input);
      input.focus();
      const finish = () => { col.title = input.value.trim() || col.title; save(); renderBoard(); };
      input.onblur = finish;
      input.onkeydown = (ev) => { if (ev.key === 'Enter') finish(); };
    };

    const listDiv = colDiv.querySelector('.kanban-col');
    listDiv.ondragover = (e) => {
      e.preventDefault();
      const indicator = getIndicator();
      const afterElement = getDragAfterElement(listDiv, e.clientY);
      if (afterElement == null) listDiv.appendChild(indicator); else listDiv.insertBefore(indicator, afterElement);
    };
    listDiv.ondrop = (e) => {
      const indicator = getIndicator();
      const afterElement = getDragAfterElement(listDiv, e.clientY);
      const cards = state.columns[draggedCardInfo.colId].cards;
      const [movedCard] = cards.splice(draggedCardInfo.cardIndex, 1);
      const targetCards = state.columns[colId].cards;
      const newIndex = afterElement ? [...listDiv.querySelectorAll('.card:not(.dragging)')].indexOf(afterElement) : targetCards.length;
      targetCards.splice(newIndex, 0, movedCard);
      indicator.remove(); save(); renderBoard();
    };

    col.cards.forEach((card, index) => {
      const query = state.searchQuery.trim();
      const matchesText = card.text.toLowerCase().includes(query);
      const matchesTags = card.tags.some(tag => tag.toLowerCase().includes(query.replace('#', '')));

      if (!query || matchesText || matchesTags) {
        listDiv.appendChild(createCardEl(card, colId, index));
      }
    });

    container.appendChild(colDiv);
  });
  document.getElementById('board-name-display').innerText = `${getBoardName().toUpperCase()} BOARD`;
}

function createCardEl(card, colId, index) {
  const div = document.createElement('div');
  div.className = "card p-3 rounded shadow-sm text-sm relative group min-h-[60px] flex flex-col justify-center";
  div.draggable = true;
  div.ondragstart = () => { draggedCardInfo = { colId, cardIndex: index }; div.classList.add('dragging'); };
  div.ondragend = () => { div.classList.remove('dragging'); getIndicator().remove(); };

  const hasTags = card.tags && card.tags.length > 0;
  const tagsHtml = hasTags
    ? `<div class="tags-display flex flex-wrap gap-1 mt-2 pt-2 border-t border-dotted border-gray-300 dark:border-gray-600">` +
    card.tags.map(tagName => {
      const t = state.availableTags.find(at => at.name === tagName);
      return t ? `<span class="tag-chip ${TAG_COLORS[t.color]}">${t.name}</span>` : '';
    }).join('') + `</div>`
    : '';

  div.innerHTML = `
    <button class="delete-btn absolute top-1 right-1 text-gray-400 hover:text-red-500 hidden group-hover:block px-1 z-10">
      <i class="fa-solid fa-trash-can text-[10px]"></i>
    </button>
    <div class="card-content break-words pointer-events-none">${parseMarkdown(card.text)}</div>
    ${tagsHtml}`;

  div.querySelector('.delete-btn').onclick = (e) => {
    e.stopPropagation();
    cardToDeleteInfo = { colId, cardIndex: index };
    document.getElementById('delete-modal').showModal();
  };
  div.onclick = (e) => { if (e.target.tagName !== 'INPUT') enterEditMode(div, colId, index); };
  return div;
}

function parseMarkdown(text) {
  let s = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  let lines = s.split('\n'), result = [], inList = false, isTask = false;
  lines.forEach(line => {
    const trimmed = line.trim(), checkboxMatch = trimmed.match(/^- \[( |x)\] (.*)/i);
    if (checkboxMatch) {
      if (!inList || !isTask) { if (inList) result.push('</ul>'); result.push('<ul class="list-none ml-1 mt-1">'); inList = true; isTask = true; }
      const isChecked = checkboxMatch[1].toLowerCase() === 'x', content = checkboxMatch[2];
      result.push(`<li class="flex items-start gap-2 mb-1 leading-tight"><input type="checkbox" ${isChecked ? 'checked' : ''} class="task-checkbox pointer-events-auto" data-content="${content}"><span class="${isChecked ? 'line-through opacity-50' : ''}">${content}</span></li>`);
    } else if (trimmed.startsWith('- ')) {
      if (!inList || isTask) { if (inList) result.push('</ul>'); result.push('<ul class="list-disc list-inside ml-2 mt-1">'); inList = true; isTask = false; }
      result.push(`<li>${trimmed.substring(2)}</li>`);
    } else { if (inList) { result.push('</ul>'); inList = false; } result.push(line + (line.trim() ? '<br>' : '')); }
  });
  if (inList) result.push('</ul>'); return result.join('');
}

document.getElementById('board-container').addEventListener('change', (e) => {
  if (e.target.classList.contains('task-checkbox')) {
    const checkbox = e.target, cardEl = checkbox.closest('.card');
    const colId = cardEl.closest('.column-container').querySelector('.kanban-col').id;
    const allCardsInCol = [...cardEl.parentElement.querySelectorAll('.card')];
    const cardIndex = allCardsInCol.indexOf(cardEl);
    const cardData = state.columns[colId].cards[cardIndex], targetContent = checkbox.dataset.content;
    cardData.text = checkbox.checked ? cardData.text.replace(`- [ ] ${targetContent}`, `- [x] ${targetContent}`) : cardData.text.replace(`- [x] ${targetContent}`, `- [ ] ${targetContent}`);
    save(); cardEl.querySelector('.card-content').innerHTML = parseMarkdown(cardData.text);
  }
});

let _indicator;
function getIndicator() { if (!_indicator) { _indicator = document.createElement('div'); _indicator.className = 'drop-indicator'; } return _indicator; }
function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.card:not(.dragging)')];
  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect(), offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) return { offset: offset, element: child }; else return closest;
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function enterEditMode(cardEl, colId, index) {
  const card = state.columns[colId].cards[index];
  cardEl.draggable = false; cardEl.onclick = null;
  const picker = document.createElement('div');
  picker.className = 'tag-picker flex flex-wrap gap-2 mt-3 pt-3 border-t border-dotted border-gray-300 dark:border-gray-600 max-h-24 overflow-y-auto p-1';
  const renderPickerTags = () => {
    picker.innerHTML = '';
    state.availableTags.forEach(tagObj => {
      const isActive = card.tags.includes(tagObj.name), chip = document.createElement('span');
      chip.className = `tag-chip tag-chip-interactive transition-all ${TAG_COLORS[tagObj.color]} ${isActive ? 'ring-2 ring-blue-500 opacity-100' : 'opacity-50'}`;
      chip.innerText = tagObj.name;
      chip.onmousedown = (e) => { e.preventDefault(); if (card.tags.includes(tagObj.name)) card.tags = card.tags.filter(t => t !== tagObj.name); else card.tags.push(tagObj.name); renderPickerTags(); };
      picker.appendChild(chip);
    });
  };
  renderPickerTags();
  const ta = document.createElement('textarea');
  ta.className = "card-textarea"; ta.value = card.text;
  cardEl.innerHTML = ''; cardEl.append(ta, picker);
  ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  ta.style.height = ta.scrollHeight + 'px';
  ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; };

  const exit = () => { card.text = ta.value; save(); renderBoard(); };
  ta.onblur = exit;

  // Card edit shortcut: Cmd/Ctrl + Enter exits
  ta.onkeydown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      ta.blur();
    }
  };
}

function initSettingsColorPicker() {
  const container = document.getElementById('tag-color-picker'); container.innerHTML = '';
  Object.keys(SWATCH_HEX).forEach(color => {
    const swatch = document.createElement('div');
    swatch.className = `color-swatch ${state.selectedTagColor === color ? 'active' : ''}`;
    swatch.style.backgroundColor = SWATCH_HEX[color];
    if (state.selectedTagColor === color) swatch.innerHTML = '<i class="fa-solid fa-check text-[10px] text-white"></i>';
    swatch.onclick = () => { state.selectedTagColor = color; initSettingsColorPicker(); };
    container.appendChild(swatch);
  });
}

function renderSettingsTags() {
  const list = document.getElementById('tag-list'); list.innerHTML = '';
  state.availableTags.forEach(tag => {
    const chip = document.createElement('div'); chip.className = `tag-chip flex items-center gap-2 ${TAG_COLORS[tag.color]}`;
    chip.innerHTML = `<span>${tag.name}</span><button class="hover:opacity-50"><i class="fa-solid fa-xmark text-[10px]"></i></button>`;
    chip.querySelector('button').onclick = () => { state.availableTags = state.availableTags.filter(t => t.name !== tag.name); save(); renderSettingsTags(); };
    list.appendChild(chip);
  });
}

// --- GLOBAL EVENTS ---
function addNewCard() {
  state.columns['col-1'].cards.unshift({ text: "", tags: [] });
  renderBoard();
  const firstCard = document.getElementById('col-1').firstChild;
  enterEditMode(firstCard, 'col-1', 0);
}

document.getElementById('add-card-btn').onclick = addNewCard;

// Global Shortcuts
window.addEventListener('keydown', (e) => {
  const isMeta = e.metaKey || e.ctrlKey;
  // Add Card: Cmd/Ctrl + .
  if (isMeta && e.key === '.') {
    e.preventDefault();
    addNewCard();
  }
});

document.getElementById('search-input').oninput = (e) => {
  state.searchQuery = e.target.value.toLowerCase();
  renderBoard();
};

document.getElementById('add-tag-btn').onclick = () => {
  const input = document.getElementById('new-tag-input');
  const name = input.value.trim();
  if (!name) {
    input.setCustomValidity('Tag name cannot be empty');
    input.reportValidity();
    return;
  }
  if (state.availableTags.some(t => t.name.toLowerCase() === name.toLowerCase())) {
    input.setCustomValidity('This tag already exists');
    input.reportValidity();
    return;
  }
  input.setCustomValidity('');
  state.availableTags.push({ name, color: state.selectedTagColor });
  input.value = '';
  save();
  renderSettingsTags();
};

document.getElementById('new-tag-input').oninput = (e) => {
  e.target.setCustomValidity('');
};

document.getElementById('cancel-delete').onclick = () => {
  document.getElementById('delete-modal').close();
};

document.getElementById('confirm-delete').onclick = () => {
  state.columns[cardToDeleteInfo.colId].cards.splice(cardToDeleteInfo.cardIndex, 1);
  save(); renderBoard(); document.getElementById('delete-modal').close();
};

document.getElementById('theme-toggle').onclick = () => {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('color-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
};

document.getElementById('settings-btn').onclick = () => document.getElementById('settings-modal').showModal();
document.getElementById('close-settings').onclick = () => document.getElementById('settings-modal').close();

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
});

document.getElementById('export-btn').onclick = () => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
  a.download = `kanban-${getBoardName()}.json`; a.click();
};
document.getElementById('import-input').onchange = (e) => {
  const reader = new FileReader();
  reader.onload = (event) => { const data = JSON.parse(event.target.result); if (data.app === APP_SIGNATURE) { state = data; save(); renderBoard(); } };
  reader.readAsText(e.target.files[0]);
};
document.getElementById('reset-board-btn').onclick = () => { if (confirm("Reset everything?")) { localStorage.removeItem(STORAGE_KEY); location.reload(); } };

if (localStorage.getItem('color-theme') === 'dark') document.documentElement.classList.add('dark');
window.onload = load;
