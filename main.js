 const imagem = document.getElementById('imagemHalloween');

    imagem.addEventListener('mouseover', () => {
      imagem.src = 'img/imagem_assustadora.webp';
    });

    imagem.addEventListener('mouseout', () => {
      imagem.src = 'img/imagem_normal.jpg';
    });