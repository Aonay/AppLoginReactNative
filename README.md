Mobile II - Trabalho 02
Data de conclusão 12 de outubro de 2025 às 23:59
Instruções
Em dupla ou individualmente.

Desenvolver um aplicativo em React Native com autenticação simulada no AsyncStorage e consumo de API.


1. App inicia na Tela de Login

Campos: email e senha

Botão: Entrar

Ao clicar: valida se email/senha batem com o que foi salvo no AsyncStorage
Se sim: navega para o Dashboard


Link: “Não tem cadastro? Cadastre-se”

Ao clicar: navega para o Cadastro


2. Tela de Cadastro

Campos: nome, email, senha

Botão: Cadastrar

Ao clicar: volta para a tela de login

Salva os dados no AsyncStorage



3. Tela de Login

Valida se o email/senha batem com um usuário da lista salva

Se ok:

Recupera o nome do usuário logado

Navega para o Dashboard



4. Tela Dashboard
Exibir nome do usuário logado (resgatado do AsyncStorage com base no email logado)

Fazer fetch da API https://fakestoreapi.com/products

Exibir os produtos em cards com:

Imagem

Título

Preço

Ao clicar no card: navega para a tela de detalhes, passando os dados via params


5. Tela de Detalhes
Mostrar informações completas do produto:

Imagem grande

Nome

Descrição

Preço

Categoria

6. Logout
Botão visível na Dashboard (ou em um menu)

Ao clicar:

Limpar AsyncStorage do "usuário logado"

Navegar de volta para a tela de Login