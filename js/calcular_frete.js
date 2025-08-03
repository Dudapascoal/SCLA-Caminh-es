document.getElementById("address-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const cep = document.getElementById("cep").value;
    const address = document.getElementById("address").value;
    const uf = document.getElementById("uf").value;

    // Verifica se o CEP está no formato correto
    const cepPattern = /^\d{5}-\d{3}$/;
    if (!cepPattern.test(cep)) {
        document.getElementById("result").innerText = "Por favor, insira um CEP válido no formato xxxxx-xxx.";
        return;
    }

    if (cep && address && uf) {
        const frete = calcularFrete(uf);
        document.getElementById("result").innerText = `O frete calculado é de: R$ ${frete.toFixed(2)}`;
    } else {
        document.getElementById("result").innerText = "Por favor, preencha todos os campos corretamente.";
    }
});

function calcularFrete(uf) {
    // Tabela de preços de frete por UF
    const tabelaFrete = {
        "SP": 20,   // São Paulo
        "RJ": 30,   // Rio de Janeiro
        "MG": 45,   // Minas Gerais
        "PR": 60,   // Paraná
        "RS": 57.90,   // Rio Grande do Sul
        "BA": 108,   // Bahia
        "PE": 100,   // Pernambuco
        "CE": 130  // Ceará
    };

    // Retorna o valor do frete ou um valor padrão caso o estado não esteja na tabela
    return tabelaFrete[uf] || 150; // 150 é o frete padrão para estados não definidos
}

// Bloqueia a entrada de letras no campo de CEP, permitindo apenas números
document.getElementById("cep").addEventListener("input", function (event) {
    // Remove qualquer caractere que não seja número
    this.value = this.value.replace(/\D/g, '');

    // Adiciona o formato xxx-xxx (caso necessário)
    if (this.value.length > 5) {
        this.value = this.value.replace(/(\d{5})(\d{1,3})/, '$1-$2');
    }
});