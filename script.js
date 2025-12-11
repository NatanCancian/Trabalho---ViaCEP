// Função que limpa todos os campos do formulário
function limpaFormulario() {
    document.getElementById('rua').value = "";     
    document.getElementById('bairro').value = "";  
    document.getElementById('cidade').value = "";  
    document.getElementById('uf').value = "";     
}

// Função assíncrona para consultar o CEP usando a API ViaCEP
async function consultaCEP() {

    // Pega o valor digitado no input CEP
    const cepInput = document.querySelector("#cep").value;

    // Remove qualquer caractere que não seja número
    const cep = cepInput.replace(/\D/g, ""); 

    // Expressão regular para validar o CEP q deve ter exatamente 8 dígitos
    const validacep = /^[0-9]{8}$/;


    // Try catch para capturar erros
    try {
        // Faz a requisição a API ViaCEP usando fetch e usa await para espera
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        // joga a resposta para JSON
        const dados = await response.json();

        // Preenche os campos com os dados retornados
        document.getElementById('rua').value = dados.logradouro;
        document.getElementById('bairro').value = dados.bairro;
        document.getElementById('cidade').value = dados.localidade;
        document.getElementById('uf').value = dados.uf;

    } catch (error) {
        // Caso ocorra algum erro na requisição              
        alert("Erro ao consultar o CEP.");    
        limpaFormulario(); 
    }
}

// Função que inicializa o botão de busca
function initButton() {
    const botao = document.querySelector("#btnBuscar");  
    botao.addEventListener("click", consultaCEP);        
}

// Adiciona o evento para rodar initButton assim que o DOM estiver carregado
document.addEventListener("DOMContentLoaded", initButton);
