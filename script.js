// Seleciona elementos gerais do primeiro pop-up
const btnAbrir = document.querySelectorAll(".btnAbrir"); // Seleciona todos os botões com a classe btnAbrir
const btnFechar = document.getElementById("btnFechar");
const popup = document.getElementById("popup");

// Abre o pop-up
btnAbrir.forEach(btn => {
    btn.addEventListener("click", () => {
        popupMatriculaNovo.style.display = "flex"; // Abre o popupMatriculaNovo
    });
    
});

// Fecha o pop-up
btnFechar.addEventListener("click", () => {
    popup.style.display = "none";
});

// Fecha o pop-up se clicar fora dele
window.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});

// abugui


  const menuToggle = document.getElementById('mobile-menu-toggle');
  const navbar = document.getElementById('navbar');

  menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
  });




// ==========================
//  BOTÃO NAV -> Pop-up de Matrícula Novo
// ==========================

const btnMatriculeSeNovo = document.getElementById("btnMatriculeSeNovo");
const btnFecharMatriculaNovo = document.getElementById("btnFecharMatriculaNovo");
const popupMatriculaNovo = document.getElementById("popupMatriculaNovo");

// Abre o pop-up ao clicar no botão
btnMatriculeSeNovo.addEventListener("click", () => {
  popupMatriculaNovo.style.display = "flex";
});

// Fecha o pop-up ao clicar no botão de fechar
btnFecharMatriculaNovo.addEventListener("click", () => {
  popupMatriculaNovo.style.display = "none";
});

// Fecha o pop-up ao clicar fora dele
window.addEventListener("click", (event) => {
  if (event.target === popupMatriculaNovo) {
    popupMatriculaNovo.style.display = "none";
  }
});

// ==========================
//  MULTIPLOS BOTÕES DE MATRÍCULA
// ==========================

document.querySelectorAll("#btnMatriculeSe").forEach((btn, index) => {
    const popups = document.querySelectorAll("#popupMatricula");
    const btnsFechar = document.querySelectorAll("#btnFecharMatricula");

    btn.addEventListener("click", () => {
        popups[index].style.display = "flex";
    });

    btnsFechar[index].addEventListener("click", () => {
        popups[index].style.display = "none";
    });

    // Fecha o pop-up se clicar fora dele
    window.addEventListener("click", (event) => {
        if (event.target === popups[index]) {
            popups[index].style.display = "none";
        }
    });
});

// calculadora imc
document.getElementById("btnCalcularIMC").addEventListener("click", function() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    
    if (peso > 0 && altura > 0) {
        let imc = (peso / (altura * altura)).toFixed(2);
        let classificacao = "";

        if (imc < 18.5) classificacao = "Abaixo do peso";
        else if (imc < 24.9) classificacao = "Peso normal";
        else if (imc < 29.9) classificacao = "Sobrepeso";
        else if (imc < 34.9) classificacao = "Obesidade grau 1";
        else if (imc < 39.9) classificacao = "Obesidade grau 2";
        else classificacao = "Obesidade grau 3";

        document.getElementById("resultado").innerHTML = `Seu IMC é ${imc} (${classificacao})`;
    } else {
        document.getElementById("resultado").innerHTML = "Por favor, insira valores válidos.";
    }
});


// depoimentos
let slideIndex = 1;
        showSlides(slideIndex);

        function changeSlide(n) {
            showSlides(slideIndex += n);
        }

        function currentSlide(n) {
            showSlides(slideIndex = n);
        }

        function showSlides(n) {
            let slides = document.getElementsByClassName("testimonial-slide");
            let dots = document.getElementsByClassName("dot");
            
            if (n > slides.length) { slideIndex = 1 }
            if (n < 1) { slideIndex = slides.length }
            
            for (let i = 0; i < slides.length; i++) {
                slides[i].classList.remove("active");
            }
            
            for (let i = 0; i < dots.length; i++) {
                dots[i].classList.remove("active");
            }
            
            slides[slideIndex - 1].classList.add("active");
            dots[slideIndex - 1].classList.add("active");
        }

        // Auto-advance slides every 5 seconds
        setInterval(() => {
            changeSlide(1);
        }, 5000);


        // teste novo butao

        // Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
  // Seleciona os elementos relevantes
  const btnAbrir = document.getElementById('btnAbrir');
  const btnFechar = document.getElementById('btnFechar');
  const popup = document.getElementById('popup');
  const formulario = document.getElementById('formulario');

  // Função para abrir o pop-up
  function abrirPopup() {
      popup.style.display = 'block';
  }

  // Função para fechar o pop-up
  function fecharPopup() {
      popup.style.display = 'none';
  }

  // Evento de clique no botão de abrir
  btnAbrir.addEventListener('click', abrirPopup);

  // Evento de clique no botão de fechar
  btnFechar.addEventListener('click', fecharPopup);

  // Fechar o pop-up ao clicar fora do conteúdo
  popup.addEventListener('click', function(e) {
      if (e.target === popup) {
          fecharPopup();
      }
  });

  // Evento de envio do formulário
  formulario.addEventListener('submit', function(e) {
      e.preventDefault(); // Impede o envio padrão

      // Captura dos valores do formulário
      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const mensagem = document.getElementById('mensagem').value;

      // Validação básica
      if (nome && email && mensagem) {
          // Aqui você pode adicionar o código para enviar os dados
          console.log('Dados do formulário:', {
              nome,
              email,
              mensagem
          });

          // Feedback para o usuário
          alert('Formulário enviado com sucesso!');
          
          // Limpa o formulário e fecha o pop-up
          formulario.reset();
          fecharPopup();
      } else {
          alert('Por favor, preencha todos os campos!');
      }
  });

  // Fechar o pop-up ao pressionar ESC
  document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && popup.style.display === 'block') {
          fecharPopup();
      }
  });
});

        