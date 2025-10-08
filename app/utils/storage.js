import AsyncStorage from "@react-native-async-storage/async-storage";


const USERS_KEY = '@myapp_users';
const LOGGED_KEY = '@myapp_logged_email';

// essa funcao pega a lista de usuarios se existir traz se nao retorna uma vazia
export async function getUsers() {
  const json = await AsyncStorage.getItem(USERS_KEY);
  return json ? JSON.parse(json) : [];
}

// essa funcao salva ou cria uma lisa de usuarios
export async function saveUsers(users= []) {  
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

//essa funcao pega a lista verifica se o usuario existe adiciona o novo e salva
export async function addUser(newUser) {
  const users = await getUsers();
  if(users.find(u => u.email === newUser.email)){
    throw new Error('Email ja cadastrado');
  }
  users.push(newUser);
  await saveUsers(users);
}

export async function findUserByEmail(email) {
  const users = await getUsers();
  return users.find(u => u.email === email);
}

export async function setLoggedInEmail(email) {
  await AsyncStorage.setItem(LOGGED_KEY,email);
}

export async function getLoggedInEmail() {
  return await AsyncStorage.getItem(LOGGED_KEY);
}

export async function clearLoggedIn() {
  await AsyncStorage.removeItem(LOGGED_KEY);
}