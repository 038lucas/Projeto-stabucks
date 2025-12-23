
document.addEventListener("DOMContentLoaded", function () {
    
    const imagem = document.querySelector('.imagem-copo');

  
    window.trocarImagem = function (endereco) {
        if (imagem) {
            imagem.src = endereco;
           
            imagem.style.opacity = "0";
            setTimeout(() => {
                imagem.src = endereco;
                imagem.style.opacity = "1";
            }, 100);
        } else {
            console.error("Imagem com classe 'imagem-copo' não foi encontrada!");
        }
    };
});
document.addEventListener("DOMContentLoaded", function () {
    const imagem = document.querySelector('.imagem-copo');
    const body = document.body;
    const circulo = document.querySelector('.circulo');

    
    const coresDosCopos = {
        'img/img1.png': { fundo: '#0f3325', circulo: '#2c0b0a' },  
        'img/img2.png': { fundo: '#a83356', circulo: '#d88a9b' },  
        'img/img3.png': { fundo: '#f2d4a9', circulo: '#e69f66' }   
    };

    window.trocarImagem = function (endereco) {
        if (!imagem) return;

       
        imagem.style.opacity = '0.3';
        setTimeout(() => {
            imagem.src = endereco;
            imagem.style.opacity = '1';
        }, 200);

       
        const cores = coresDosCopos[endereco];
        if (cores) {
            body.style.backgroundColor = cores.fundo;
            circulo.style.backgroundColor = cores.circulo;
            
            body.style.transition = 'background-color 0.8s ease';
            circulo.style.transition = 'background-color 0.8s ease';
        }
    };

   
    trocarImagem('img/img1.png');
});