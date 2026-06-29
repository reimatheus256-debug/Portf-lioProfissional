// API PARA CONSULTA DE DDD 
 
document.addEventListener("DOMContentLoaded", function () {
 
    const botaoDDD = document.getElementById("btn-DDD");
    const inputDDD = document.getElementById("inputDDD");
    const respostaDDD = document.getElementById("respostaDDD");
 
    botaoDDD.addEventListener("click", async function () {
        const ddd = inputDDD.value.trim();
 
        if (!ddd) {
            respostaDDD.innerHTML = "Digite um DDD.";
            return;
        }
 
        respostaDDD.innerHTML = "Buscando...";
 
        try {
            const response = await fetch(
                `https://brasilapi.com.br/api/ddd/v1/${ddd}`
            );
 
            if (!response.ok) {
                respostaDDD.innerHTML = "DDD inválido ou não encontrado.";
                return;
            }
 
            const dados = await response.json();
 
            let html = `<p class="resultado-resumo">Estado: <strong>${dados.state}</strong> — ${dados.cities.length} cidades com DDD ${ddd}</p>`;
            html += "<ul class='lista-resultado lista-rolavel'>";
            dados.cities.forEach(function (cidade) {
                html += `<li>${cidade}</li>`;
            });
            html += "</ul>";
 
            respostaDDD.innerHTML = html;
 
        } catch (erro) {
            respostaDDD.innerHTML = "Erro ao consultar a API.";
        }
    });
 
});


// API PARA CEP

document.addEventListener("DOMContentLoaded", function () {

    const botaoCEP = document.getElementById("btn-CEP");
    const inputCEP = document.getElementById("inputCEP");
    const respostaCEP = document.getElementById("respostaCEP");

    botaoCEP.addEventListener("click", async function () {
        const cep = inputCEP.value.trim();

        if (!cep) {
            respostaCEP.innerHTML = "Digite um CEP.";
            return;
        }

        respostaCEP.innerHTML = "Buscando...";

        try {
            const response = await fetch(
                `https://brasilapi.com.br/api/cep/v1/${cep}`
            );

            if (!response.ok) {
                respostaCEP.innerHTML = "CEP inválido ou não encontrado.";
                return;
            }

            const dados = await response.json();

            respostaCEP.innerHTML = `
                <ul class="lista-resultado">
                    <li><strong>CEP:</strong> ${dados.cep}</li>
                    <li><strong>Estado:</strong> ${dados.state}</li>
                    <li><strong>Cidade:</strong> ${dados.city}</li>
                    <li><strong>Bairro:</strong> ${dados.neighborhood || "—"}</li>
                    <li><strong>Rua:</strong> ${dados.street || "—"}</li>
                </ul>
            `;

        } catch (erro) {
            respostaCEP.innerHTML = "Erro ao consultar a API.";
        }
    });

});


// API PARA CONSULTAR CNPJ

document.addEventListener("DOMContentLoaded", function () {

    const botaoCNPJ = document.getElementById("btn-CNPJ");
    const inputCNPJ = document.getElementById("inputCNPJ");
    const respostaCNPJ = document.getElementById("respostaCNPJ");

    botaoCNPJ.addEventListener("click", async function () {
        const cnpj = inputCNPJ.value.trim();

        if (!cnpj) {
            respostaCNPJ.innerHTML = "Digite um CNPJ.";
            return;
        }

        if (cnpj.length !== 14) {
            respostaCNPJ.innerHTML = "Digite um CNPJ com 14 números, sem símbolos.";
            return;
        }

        respostaCNPJ.innerHTML = "Buscando...";

        try {
            const response = await fetch(
                `https://brasilapi.com.br/api/cnpj/v1/${cnpj}`
            );

            if (!response.ok) {
                respostaCNPJ.innerHTML = "CNPJ inválido ou não encontrado.";
                return;
            }

            const dados = await response.json();

            respostaCNPJ.innerHTML = `
                <ul class="lista-resultado">
                    <li><strong>CNPJ:</strong> ${dados.cnpj || "—"}</li>
                    <li><strong>Razão social:</strong> ${dados.razao_social || "—"}</li>
                    <li><strong>Nome fantasia:</strong> ${dados.nome_fantasia || "—"}</li>
                    <li><strong>Situação cadastral:</strong> ${dados.descricao_situacao_cadastral || "—"}</li>
                    <li><strong>Data de abertura:</strong> ${dados.data_inicio_atividade || "—"}</li>
                    <li><strong>Porte:</strong> ${dados.porte || "—"}</li>
                    <li><strong>Natureza jurídica:</strong> ${dados.natureza_juridica || "—"}</li>
                    <li><strong>Logradouro:</strong> ${dados.logradouro || "—"}, ${dados.numero || "s/n"}</li>
                    <li><strong>Bairro:</strong> ${dados.bairro || "—"}</li>
                    <li><strong>Município:</strong> ${dados.municipio || "—"}</li>
                    <li><strong>UF:</strong> ${dados.uf || "—"}</li>
                    <li><strong>CEP:</strong> ${dados.cep || "—"}</li>
                    <li><strong>Email:</strong> ${dados.email || "—"}</li>
                    <li><strong>Telefone:</strong> ${dados.ddd_telefone_1 || "—"}</li>
                    <li><strong>CNAE principal:</strong> ${dados.cnae_fiscal_descricao || "—"}</li>
                </ul>
            `;

        } catch (erro) {
            respostaCNPJ.innerHTML = "Erro ao consultar a API.";
        }
    });

});
