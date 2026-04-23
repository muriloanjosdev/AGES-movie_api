const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const API_URL = "http://localhost:3010";

console.log("========================================");
console.log("   MOVIE-API: SISTEMA DE GERENCIAMENTO  ");
console.log("========================================\n");

async function mainMenu() {
  console.log("\n--- MENU PRINCIPAL ---");
  console.log("1. Usuários (Login/Criar/Listar/Apagar)");
  console.log("2. Filmes (Criar/Listar/Atualizar/Apagar)");
  console.log("3. Reviews (Criar/Listar por Filme ou Usuário/Apagar)");
  console.log("0. Sair");

  rl.question("\nEscolha uma categoria: ", async (choice) => {
    switch (choice) {
      case '1': await userMenu(); break;
      case '2': await movieMenu(); break;
      case '3': await reviewMenu(); break;
      case '0': process.exit();
    }
    mainMenu();
  });
}

// ==========================================
// SUB-MENU: USUÁRIOS
// ==========================================
async function userMenu() {
  console.log("\n[ MENU USUÁRIOS ]");
  console.log("1. Login");
  console.log("2. Criar Novo Usuário");
  console.log("3. Listar Todos");
  console.log("4. Apagar Usuário (ID)");

  const op = await ask("\nEscolha uma opção: ");
  if (op === '1') {
    const username = await ask("Username: ");
    const password = await ask("Password: ");
    await apiCall('/users/login', 'POST', { username, password });
  } else if (op === '2') {
    const username = await ask("Novo Username: ");
    const password = await ask("Senha: ");
    await apiCall('/users', 'POST', { username, password });
  } else if (op === '3') {
    await apiCall('/users', 'GET');
  } else if (op === '4') {
    const id = await ask("ID do Usuário para apagar: ");
    await apiCall(`/users/${id}`, 'DELETE');
  }
}

// ==========================================
// SUB-MENU: FILMES
// ==========================================
async function movieMenu() {
  console.log("\n[ MENU FILMES ]");
  console.log("1. Listar Filmes");
  console.log("2. Adicionar Filme");
  console.log("3. Atualizar Filme (ID)");
  console.log("4. Apagar Filme (ID)");

  const op = await ask("\nEscolha uma opção: ");
  if (op === '1') {
    await apiCall('/movies', 'GET');
  } else if (op === '2') {
    const title = await ask("Título: ");
    const description = await ask("Descrição: ");
    const director = await ask("Diretor: ");
    const year = await ask("Ano: ");
    const genre = await ask("Gênero: ");
    await apiCall('/movies', 'POST', { title, description, director, year, genre });
  } else if (op === '3') {
    const id = await ask("ID do Filme: ");
    const title = await ask("Novo Título (ou deixe vazio): ");
    const description = await ask("Nova Descrição: ");
    await apiCall(`/movies/${id}`, 'PATCH', { title, description });
  } else if (op === '4') {
    const id = await ask("ID do Filme para apagar: ");
    await apiCall(`/movies/${id}`, 'DELETE');
  }
}

// ==========================================
// SUB-MENU: REVIEWS
// ==========================================
async function reviewMenu() {
  console.log("\n[ MENU REVIEWS ]");
  console.log("1. Criar Review");
  console.log("2. Ver Reviews por FILME (ID)");
  console.log("3. Ver Reviews por USUÁRIO (ID)");
  console.log("4. Apagar Review (ID)");

  const op = await ask("\nEscolha uma opção: ");
  if (op === '1') {
    const movieId = await ask("ID do Filme: ");
    const userId = await ask("ID do Usuário: ");
    const comment = await ask("Comentário: ");
    const stars = parseInt(await ask("Estrelas (1-5): "));
    await apiCall('/reviews', 'POST', { movieId, userId, comment, stars });
  } else if (op === '2') {
    const idMovie = await ask("ID do Filme: ");
    await apiCall(`/reviews/movie/${idMovie}`, 'GET');
  } else if (op === '3') {
    const idUser = await ask("ID do Usuário: ");
    await apiCall(`/reviews/user/${idUser}`, 'GET');
  } else if (op === '4') {
    const id = await ask("ID da Review: ");
    await apiCall(`/reviews/${id}`, 'DELETE');
  }
}

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

async function apiCall(endpoint, method, body = null) {
  try {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    if (body) {
      Object.keys(body).forEach(key => body[key] === "" && delete body[key]);
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_URL}${endpoint}`, options);
    const data = await response.json();

    console.log("\n---------------------------");
    console.log(`STATUS: ${response.status}`);
    console.log("RESPOSTA DO SERVIDOR:");
    console.log(JSON.stringify(data, null, 2));
    console.log("---------------------------\n");
  } catch (err) {
    console.error("\n[ERRO]: Verifique se a API está rodando em http://localhost:3010");
  }
}

mainMenu();
