function votar(opcaoEscolhida) {
    const containerOpcoes = document.getElementById('votacaoOpcoes');
    if (!containerOpcoes || containerOpcoes.classList.contains('votado')) return;

    containerOpcoes.classList.add('votado');

    const elemArg = document.getElementById('percent-argentina');
    const barraArg = document.getElementById('barra-argentina');
    if (elemArg && barraArg) {
        elemArg.innerText = resultadosVotacao.argentina + '%';
        barraArg.style.width = resultadosVotacao.argentina + '%';
    }

    const elemEmp = document.getElementById('percent-empate');
    const barraEmp = document.getElementById('barra-empate');
    if (elemEmp && barraEmp) {
        elemEmp.innerText = resultadosVotacao.empate + '%';
        barraEmp.style.width = resultadosVotacao.empate + '%';
    }

    const elemCab = document.getElementById('percent-caboverde');
    const barraCab = document.getElementById('barra-caboverde');
    if (elemCab && barraCab) {
        elemCab.innerText = resultadosVotacao.caboverde + '%';
        barraCab.style.width = resultadosVotacao.caboverde + '%';
    }

    const msg = document.getElementById('mensagemAgradecimento');
    if (msg) msg.style.display = 'block';
}