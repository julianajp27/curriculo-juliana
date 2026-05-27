document.addEventListener('DOMContentLoaded', () => {
    const botoes = document.querySelectorAll('.btn-design-wix');
    const conteudosDetalhes = document.querySelectorAll('.detalhes-projeto');

    // Esconde todos os detalhes inicialmente
    conteudosDetalhes.forEach(detalhe => {
        detalhe.style.display = 'none';
    });

    botoes.forEach(botao => {
        botao.addEventListener('click', function() {
            // Encontra a div de detalhes que está acima do botão
            const detalhesProjeto = this.previousElementSibling;

            // Alterna a classe 'active' no botão (para rodar a setinha)
            this.classList.toggle('active');

            if (detalhesProjeto.style.display === 'none') {
                detalhesProjeto.style.display = 'block';
                // Atualiza o texto mantendo o ícone
                this.innerHTML = 'Ver menos detalhes <i class="fas fa-chevron-down"></i>';
            } else {
                detalhesProjeto.style.display = 'none';
                // Atualiza o texto mantendo o ícone
                this.innerHTML = 'Ver mais detalhes <i class="fas fa-chevron-down"></i>';
            }
        });
    });
});