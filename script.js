function abrirModal(nome, detalhes) {
    document.getElementById('modal-titulo').innerText = nome;
    document.getElementById('modal-detalhes').innerText = detalhes;
    document.getElementById('modal').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

window.onclick = function(event) {
    let modal = document.getElementById('modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
