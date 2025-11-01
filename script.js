const API_BASE = 'https://rickandmortyapi.com/api/character';

const output = document.getElementById('output');
const message = document.getElementById('message');

const nameInput = document.getElementById('name');
const statusInput = document.getElementById('status');
const speciesInput = document.getElementById('species');
const genderInput = document.getElementById('gender');

const btnAll = document.getElementById('getAll');
const btnFilter = document.getElementById('getFiltered');

function clear() {
    output.innerHTML = "";
    message.textContent = "";
}

function showMessage(text) {
    message.textContent = text;
    message.style.color = 'black';
}

function showError(text) {
    message.textContent = text;
    message.style.color = 'red';
}

function buildQueryParams() {
    const params = new URLSearchParams();
    if (nameInput.value.trim()) params.append('name', nameInput.value.trim());
    if (statusInput.value.trim()) params.append('status', statusInput.value.trim());
    if (speciesInput.value.trim()) params.append('species', speciesInput.value.trim());
    if (genderInput.value.trim()) params.append('gender', genderInput.value.trim());
    return params.toString();
}


async function fetchAllCharacters(url) {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Error al obtener los personajes');
        const data = await res.json();
        return data.results || [];
    } catch (error) {
        throw error;
    }
}


function showCharacters(list) {
    output.innerHTML = "";
    list.forEach(character => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}" />
            <h3>${character.name}</h3>
            <p>${character.species} - ${character.status}</p>
        `;
        output.appendChild(card);
    });
}


btnAll.addEventListener('click', async () => {
    clear();
    showMessage('Obteniendo todos los personajes...');
    try {
        const list = await fetchAllCharacters(API_BASE);
        if (!list.length) {
            showError('No se encontraron personajes');
        } else {
            showCharacters(list);
            showMessage(`Se encontraron ${list.length} personajes`);
        }
    } catch (err) {
        showError(err.message || 'Error al obtener los personajes');
    }
});


btnFilter.addEventListener('click', async () => {
    clear();
    const params = buildQueryParams();
    if (!params) {
        showError('No aplicaste ningún filtro');
        return;
    }
    showMessage('Obteniendo personajes filtrados...');
    try {
        const list = await fetchAllCharacters(`${API_BASE}?${params}`);
        if (!list.length) {
            showError('No se encontraron personajes con esos filtros');
        } else {
            showCharacters(list);
            showMessage(`Se encontraron ${list.length} personajes`);
        }
    } catch (err) {
        showError(err.message || 'Error al obtener los personajes');
    }
});
