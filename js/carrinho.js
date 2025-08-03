function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function atualizarCarrinho() {
    const listaCarrinho = document.getElementById("lista-carrinho");
    const subtotalEl = document.getElementById("subtotal");
    const freteInput = document.getElementById("frete");
    const totalEl = document.getElementById("total");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Inicializar subtotal
    let subtotal = 0;

    if (cart.length === 0) {
        listaCarrinho.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
        subtotalEl.textContent = formatarPreco(0);
        freteInput.value = 0;
        totalEl.textContent = formatarPreco(0);
        return;
    }

    listaCarrinho.innerHTML = "";

    cart.forEach((item, index) => {
        const preco = Number(item.preco) || 0;
        const quantidade = Number(item.quantidade) || 1;
        const itemTotal = preco * quantidade;
        subtotal += itemTotal;

        const itemElement = document.createElement("div");
        itemElement.className = "item-carrinho";
        itemElement.innerHTML = `
                    <img src="${item.imagem}" alt="${item.nome}">
                    <div class="item-info">
                        <h3>${item.nome}</h3>
                        <p>${formatarPreco(preco)}</p>
                        <div class="quantidade">
                            <button onclick="alterarQuantidade(${index}, -1)">-</button>
                            <input type="number" value="${quantidade}" min="1" onchange="atualizarQuantidade(${index}, this.value)">
                            <button onclick="alterarQuantidade(${index}, 1)">+</button>
                        </div>
                        <span class="remover" onclick="removerItem(${index})">Remover</span>
                    </div>
                `;
        listaCarrinho.appendChild(itemElement);
    });

    const frete = Number(freteInput.value) || 0;
    const total = subtotal + frete;

    subtotalEl.textContent = formatarPreco(subtotal);
    totalEl.textContent = formatarPreco(total);
}

function alterarQuantidade(index, delta) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantidade = Math.max(1, Number(cart[index].quantidade) + delta);
    localStorage.setItem("cart", JSON.stringify(cart));
    atualizarCarrinho();
}

function atualizarQuantidade(index, value) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const novaQuantidade = parseInt(value);
    if (novaQuantidade >= 1) {
        cart[index].quantidade = novaQuantidade;
        localStorage.setItem("cart", JSON.stringify(cart));
        atualizarCarrinho();
    } else {
        alert("A quantidade deve ser pelo menos 1.");
        atualizarCarrinho();
    }
}

function removerItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    atualizarCarrinho();
}

// Modal functionality
const modal = document.getElementById("modal-compra");
const btnFinalizar = document.querySelector(".botao-finalizar");
const spanFechar = document.querySelector(".fechar");
const formCompra = document.getElementById("form-compra");
const precoFinalEl = document.getElementById("preco-final");
const cursoTecnicoSelect = document.getElementById("curso-tecnico");

btnFinalizar.onclick = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Seu carrinho está vazio. Adicione itens antes de finalizar a compra.");
        return;
    }
    modal.style.display = "block";
    cursoTecnicoSelect.value = "";
    atualizarPrecoFinal();
};

spanFechar.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

function atualizarPrecoFinal() {
    let subtotal = 0;
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.forEach(item => {
        const preco = Number(item.preco) || 0;
        const quantidade = Number(item.quantidade) || 1;
        subtotal += preco * quantidade;
    });
    const frete = Number(document.getElementById("frete").value) || 0;
    let precoFinal = subtotal + frete;
    if (cursoTecnicoSelect.value === "sim") {
        precoFinal *= 0.5;
    }
    precoFinalEl.textContent = `Preço final: ${formatarPreco(precoFinal)}`;
}

cursoTecnicoSelect.addEventListener("change", atualizarPrecoFinal);

formCompra.addEventListener("submit", (e) => {
    e.preventDefault();
    let subtotal = 0;
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.forEach(item => {
        const preco = Number(item.preco) || 0;
        const quantidade = Number(item.quantidade) || 1;
        subtotal += preco * quantidade;
    });
    const frete = Number(document.getElementById("frete").value) || 0;
    let precoCompra = subtotal + frete;
    if (cursoTecnicoSelect.value === "sim") {
        precoCompra *= 0.5;
    }
    alert(`Compra confirmada! Valor final: ${formatarPreco(precoCompra)}. Obrigado por comprar conosco.`);
    localStorage.removeItem("cart"); // Clear cart
    modal.style.display = "none";
    formCompra.reset();
    atualizarCarrinho(); // Refresh cart display
});

// Inicializar o carrinho ao carregar a página
atualizarCarrinho();

// Atualizar total quando o frete for alterado
document.getElementById("frete").addEventListener("input", () => {
    const freteValue = Number(document.getElementById("frete").value) || 0;
    if (freteValue < 0) {
        document.getElementById("frete").value = 0;
        alert("O valor do frete não pode ser negativo.");
    }
    atualizarCarrinho();
});