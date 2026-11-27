// Alterna entre tema claro e escuro
function alterarFundo() {
    document.body.classList.toggle('escuro');
}

// Evita que texto digitado no formulário vire HTML na página
function escapar(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Na página principal: busca a lista no servidor (rota GET) e monta os cards
const container = document.querySelector('.todosCards');

if (container) {
    fetch('/api/lista')
        .then((resposta) => resposta.json())
        .then((dados) => {
            container.innerHTML = ''; // Limpa o container antes de renderizar

            // Catálogo ainda vazio
            if (dados.length === 0) {
                container.innerHTML = '<p class="vazio">Nenhum jogo cadastrado ainda. Vá em Formulário e adicione o primeiro!</p>';
                return;
            }

            dados.forEach((obra) => {
                container.innerHTML += `
                <div class="card">
                    <div class="texto">
                        <h3 class="titulo">${escapar(obra.titulo)}</h3>
                        <p>${escapar(obra.descricao)}</p>
                    </div>
                    <div class="img">
                        <img src="${escapar(obra.imagem)}" alt="${escapar(obra.descImagem)}">
                    </div>
                </div>
                `;
            });
        })
        .catch((erro) => console.error('Erro ao buscar as obras:', erro));
}
