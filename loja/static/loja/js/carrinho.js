/**
 * Carrinho de compras simples usando localStorage
 * Comentários explicam cada parte para facilitar o entendimento
 */

// Chave usada para salvar o carrinho no navegador
const CHAVE_CARRINHO = 'carrinho_loja_livros';

/**
 * Retorna o carrinho atual (array de itens) ou um array vazio
 */
function obterCarrinho() {
    const dados = localStorage.getItem(CHAVE_CARRINHO);
    return dados ? JSON.parse(dados) : [];
}

/**
 * Salva o carrinho no localStorage
 */
function salvarCarrinho(carrinho) {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

/**
 * Adiciona um produto ao carrinho (ou aumenta a quantidade se já existir)
 * @param {string} id - Identificador único do livro
 * @param {string} nome - Nome completo do livro
 * @param {number} preco - Preço em número (ex: 66.50)
 */
function adicionarAoCarrinho(id, nome, preco) {
    const carrinho = obterCarrinho();
    
    // Procura se o produto já está no carrinho
    const itemExistente = carrinho.find(item => item.id === id);
    
    if (itemExistente) {
        // Se já existe, aumenta a quantidade
        itemExistente.quantidade += 1;
    } else {
        // Se não existe, adiciona um novo item
        carrinho.push({
            id: id,
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }
    
    salvarCarrinho(carrinho);
    
    // Feedback visual simples
    alert('Livro adicionado ao carrinho!');
    
    // Opcional: redireciona para o carrinho
    // window.location.href = 'carrinho.html';
}

/**
 * Remove um item do carrinho pelo id
 */
function removerDoCarrinho(id) {
    let carrinho = obterCarrinho();
    carrinho = carrinho.filter(item => item.id !== id);
    salvarCarrinho(carrinho);
    renderizarCarrinho(); // Atualiza a tela
}

/**
 * Altera a quantidade de um item (+1 ou -1)
 */
function alterarQuantidade(id, delta) {
    const carrinho = obterCarrinho();
    const item = carrinho.find(i => i.id === id);
    
    if (item) {
        item.quantidade += delta;
        if (item.quantidade <= 0) {
            // Se chegou a zero, remove o item
            removerDoCarrinho(id);
            return;
        }
        salvarCarrinho(carrinho);
        renderizarCarrinho();
    }
}

/**
 * Calcula o total do carrinho
 */
function calcularTotal(carrinho) {
    return carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
}

/**
 * Formata um número como moeda brasileira (R$ 66,50)
 */
function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/**
 * Renderiza a tabela do carrinho na página carrinho.html
 * Só funciona se estiver na página do carrinho
 */
function renderizarCarrinho() {
    const tbody = document.querySelector('.tabela-carrinho tbody');
    const totalElement = document.getElementById('total-carrinho');
    
    if (!tbody) return; // Não está na página do carrinho
    
    const carrinho = obterCarrinho();
    tbody.innerHTML = ''; // Limpa a tabela
    
    if (carrinho.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Seu carrinho está vazio.</td></tr>';
        if (totalElement) totalElement.textContent = 'Total: R$ 0,00';
        return;
    }
    
    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.nome}</td>
            <td>${formatarPreco(item.preco)}</td>
            <td>
                <button class="btn-qtd" onclick="alterarQuantidade('${item.id}', -1)">-</button>
                ${item.quantidade}
                <button class="btn-qtd" onclick="alterarQuantidade('${item.id}', 1)">+</button>
            </td>
            <td>${formatarPreco(subtotal)}</td>
            <td><button class="btn-remover" onclick="removerDoCarrinho('${item.id}')">Remover</button></td>
        `;
        tbody.appendChild(tr);
    });
    
    if (totalElement) {
        totalElement.innerHTML = `<strong>Total: ${formatarPreco(calcularTotal(carrinho))}</strong>`;
    }
}

/**
 * Limpa o carrinho (usado após finalizar a compra)
 */
function limparCarrinho() {
    localStorage.removeItem(CHAVE_CARRINHO);
}

// Quando a página carregar, se for a página do carrinho, renderiza os itens
document.addEventListener('DOMContentLoaded', function() {
    renderizarCarrinho();
});
