document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formTribuna');
    const textarea = document.getElementById('caixaTexto');
    const contador = document.getElementById('contadorCaracteres');
    const inputFicheiro = document.getElementById('input-ficheiro');
    const nomeFicheiro = document.getElementById('nome-ficheiro');
    const areaFormulario = document.getElementById('areaFormulario');
    const areaSucesso = document.getElementById('areaSucesso');
    const msgAlerta = document.getElementById('mensagemAlerta');

    const MIN_CARACTERES = 100;

    // 1. Mostrar ficheiro anexado
    if (inputFicheiro && nomeFicheiro) {
        inputFicheiro.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                nomeFicheiro.textContent = `📎 Ficheiro: ${e.target.files[0].name}`;
            } else {
                nomeFicheiro.textContent = '';
            }
        });
    }

    // 2. Contador de caracteres em tempo real
    if (textarea && contador) {
        textarea.addEventListener('input', () => {
            const total = textarea.value.trim().length;
            contador.textContent = `${total} / 5000 caracteres`;
            
            // Oculta o alerta assim que o utilizador começa a escrever
            if (msgAlerta) {
                msgAlerta.style.display = 'none';
            }
        });
    }

    // 3. Função para mostrar o alerta no layout do site
    function mostrarAlertaNoSite(mensagem, tipo) {
        if (!msgAlerta) return;

        msgAlerta.textContent = mensagem;
        msgAlerta.style.display = 'block';

        if (tipo === 'erro') {
            msgAlerta.className = 'mensagem-alerta alerta-erro';
        } else if (tipo === 'aviso') {
            msgAlerta.className = 'mensagem-alerta alerta-aviso';
        }
    }

    // 4. Clique no Botão ENVIAR
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Impede a página de recarregar

            const texto = textarea ? textarea.value.trim() : "";
            const temFicheiro = inputFicheiro && inputFicheiro.files.length > 0;

            // RESTRIÇÃO 1: Nada escrito nem ficheiro anexado
            if (texto.length === 0 && !temFicheiro) {
                mostrarAlertaNoSite('Escreve um texto ou adiciona um ficheiro antes de enviar!', 'erro');
                if (textarea) textarea.focus();
                return;
            }

            // RESTRIÇÃO 2: Texto demasiado curto (< 100 caracteres) sem ficheiro
            if (texto.length > 0 && texto.length < MIN_CARACTERES && !temFicheiro) {
                mostrarAlertaNoSite(`O teu texto precisa de pelo menos ${MIN_CARACTERES} caracteres. (Atual: ${texto.length})`, 'aviso');
                if (textarea) textarea.focus();
                return;
            }

            // SUCESSO! Transição para o ecrã de sucesso do site
            if (areaFormulario && areaSucesso) {
                areaFormulario.style.display = 'none';
                areaSucesso.style.display = 'flex';
            }
        });
    }
});