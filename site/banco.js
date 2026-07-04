// ==========================================
// 1. CONFIGURAÇÃO DO BANCO DE DADOS LOCAL
// ==========================================
//
// COMO TROCAR USUÁRIO E SENHA DE ALGUÉM:
// Basta editar os campos "usuario" e "senha" do cadastro desejado.
// Exemplo: pra trocar "jogador1" -> usuário "lucas", senha "michigan",
// o cadastro dele ficaria assim:
//   { usuario: "lucas", senha: "michigan", nick: "Specter_BR", ... }
// (já apliquei esse exemplo abaixo)
//
// ATENÇÃO: essas senhas ficam em texto puro dentro deste arquivo, que
// roda no navegador. Qualquer pessoa que abrir o "Inspecionar" do
// navegador consegue ler esse arquivo e ver todas as senhas. Não tem
// problema pra um projeto entre amigos, mas não use senhas que as
// pessoas usam em outros lugares.
//
// TODOS os jogadores agora apontam para o mesmo jogo: o Dogfight Online.
// ==========================================

const URL_JOGO_AVIAO = "dogfight-online.html";

const LISTA_DE_USUARIOS = [
    { usuario: "admin", senha: "1234", nick: "Mestre Supremo", classe: "Desenvolvedor", cor: "#ff007f", gameUrl: URL_JOGO_AVIAO },
    { usuario: "lucas", senha: "michigan", nick: "Specter_BR", classe: "Guerreiro", cor: "#00f0ff", gameUrl: URL_JOGO_AVIAO },
    { usuario: "jogador2", senha: "senhaJogador2", nick: "ShadowHunter", classe: "Arqueiro", cor: "#ba55d3", gameUrl: URL_JOGO_AVIAO },
    { usuario: "cyber_ninja", senha: "998877", nick: "Neon_Shinobi", classe: "Assassino", cor: "#32cd32", gameUrl: URL_JOGO_AVIAO },
    { usuario: "mestre_dos_games", senha: "games2026", nick: "Player_X", classe: "Mago", cor: "#ffaa00", gameUrl: URL_JOGO_AVIAO },
    { usuario: "player_one", senha: "password1", nick: "Anom_Player", classe: "Suporte", cor: "#ffffff", gameUrl: URL_JOGO_AVIAO },
    { usuario: "valkyrie", senha: "vlk4321", nick: "Brunhilde_Gamer", classe: "Paladina", cor: "#ff4500", gameUrl: URL_JOGO_AVIAO }
];

// ==========================================
// 2. FUNÇÃO QUE VALIDA O LOGIN
// ==========================================
function verificarCredenciais(usuarioDigitado, senhaDigitada) {
    const usuarioEncontrado = LISTA_DE_USUARIOS.find(function(cadastro) {
        return cadastro.usuario.toLowerCase() === usuarioDigitado.toLowerCase() && String(cadastro.senha) === String(senhaDigitada);
    });
    return !!usuarioEncontrado;
}

// ==========================================
// 3. FUNÇÃO QUE BUSCA OS DADOS PARA O PAINEL
// ==========================================
function obterDadosDoJogador(usuario) {
    return LISTA_DE_USUARIOS.find(function(cadastro) {
        return cadastro.usuario.toLowerCase() === usuario.toLowerCase();
    });
}
