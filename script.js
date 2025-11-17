// Lista de cursos para o carrossel
const courses = [
  "Produção de Vídeos para Redes Sociais",
  "Edição de Vídeo Profissional",
  "Motion Graphics e Animação",
  "Storytelling em Vídeo",
  "Copywriting para Vendas",
  "Escrita Persuasiva para Social Media",
  "Funis de Vendas e E-mail Marketing",
  "Neuromarketing e Gatilhos Mentais",
  "Design Gráfico para Marketing Digital",
  "Branding e Identidade Visual",
  "Social Media Design (posts, stories, reels)",
  "UX/UI Design (experiência do usuário em apps e sites)",
  "Inteligência Artificial",
  "Afiliado - Curso"
];

const durations = ["4h30m", "5h00m", "5h30m", "6h00m", "7h00m"];

document.addEventListener("DOMContentLoaded", () => {
  // ----- Smooth scroll para links do header -----
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", event => {
      const href = link.getAttribute("href");

      // se não for âncora (#), deixa o comportamento normal (ex: trilha.html)
      if (!href || !href.startsWith("#")) return;

      event.preventDefault();
      const targetId = href.replace("#", "");
      const section = document.getElementById(targetId);

      if (section) {
        window.scrollTo({
          top: section.offsetTop - 80,
          behavior: "smooth"
        });
      }
    });
  });

  // ----- Dropdown "categorias" -----
  const toggle = document.getElementById("categories-toggle");
  const menu = document.getElementById("categories-menu");

  if (toggle && menu) {
    // abre/fecha ao clicar no botão
    toggle.addEventListener("click", event => {
      event.stopPropagation();
      menu.classList.toggle("open");
      toggle.classList.toggle("open");
    });

    // fecha se clicar fora
    document.addEventListener("click", event => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) {
        menu.classList.remove("open");
        toggle.classList.remove("open");
      }
    });

    // fecha com ESC
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        menu.classList.remove("open");
        toggle.classList.remove("open");
      }
    });
  }

  // ----- Montagem do carrossel (página inicial) -----
  const track = document.getElementById("courses-track");

  if (track) {
    // monta os cards
    courses.forEach((title, index) => {
      const card = document.createElement("article");
      card.className = "course-card";

      const thumb = document.createElement("div");
      thumb.className = "course-thumb";

      const tag = document.createElement("div");
      tag.className = "course-tag";
      tag.textContent = "TÁ CHEGANDO!";

      const duration = document.createElement("div");
      duration.className = "course-duration";
      duration.textContent = durations[index % durations.length];

      const thumbText = document.createElement("div");
      thumbText.className = "thumb-text";
      thumbText.textContent = "DIGITAL COURSE";

      thumb.appendChild(tag);
      thumb.appendChild(duration);
      thumb.appendChild(thumbText);

      const body = document.createElement("div");
      body.className = "course-body";

      const titleEl = document.createElement("h3");
      titleEl.className = "course-title";
      titleEl.textContent = title;

      const teacher = document.createElement("p");
      teacher.className = "course-teacher";
      teacher.textContent = "por Eagles Labz Team";

      body.appendChild(titleEl);
      body.appendChild(teacher);

      card.appendChild(thumb);
      card.appendChild(body);
      track.appendChild(card);
    });

    // ----- Navegação do carrossel -----
    const prevBtn = document.querySelector('[data-carousel="prev"]');
    const nextBtn = document.querySelector('[data-carousel="next"]');

    const scrollAmount = () => track.clientWidth * 0.6;

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
      });

      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: scrollAmount(), behavior: "smooth" });
      });
    }
  }

  // ----- TRILHA: CARROSSEL "RUMO A PROFISSÃO" -----
  const trilhaSlides = document.querySelectorAll(".trilha-slide");
  const trilhaPrev = document.querySelector("[data-trilha='prev']");
  const trilhaNext = document.querySelector("[data-trilha='next']");
  const trilhaRoleTop = document.getElementById("trilha-banner-role");

  if (trilhaSlides.length && trilhaPrev && trilhaNext) {
    let currentTrilha = 0;

    function showTrilha(index) {
      trilhaSlides[currentTrilha].classList.remove("active");

      // loop infinito
      const total = trilhaSlides.length;
      currentTrilha = (index + total) % total;

      const slide = trilhaSlides[currentTrilha];
      slide.classList.add("active");

      if (trilhaRoleTop) {
        trilhaRoleTop.textContent = slide.dataset.role;
      }

      // troca a cor do banner pelo data-color
      const page = document.querySelector(".trilha-profissao-page");
      if (page) {
        page.setAttribute("data-color", slide.dataset.color || "");
      }
    }

    trilhaPrev.addEventListener("click", () => showTrilha(currentTrilha - 1));
    trilhaNext.addEventListener("click", () => showTrilha(currentTrilha + 1));

    // garante estado inicial
    showTrilha(0);
  }
});
// ===== CARROSSEL – SETAS =====
const trackWrapper = document.querySelector(".carousel-track-wrapper");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

if (trackWrapper && prevBtn && nextBtn) {
  // passo = quase a largura visível do carrossel (mais rápido)
  const step = trackWrapper.clientWidth * 0.9;

  // BOTÃO DA DIREITA (next) → anda pra frente
  nextBtn.addEventListener("click", () => {
    trackWrapper.scrollBy({
      left: step,
      behavior: "smooth",
    });
  });

  // BOTÃO DA ESQUERDA (prev) → volta
  prevBtn.addEventListener("click", () => {
    trackWrapper.scrollBy({
      left: -step,
      behavior: "smooth",
    });
  });
}
// CARROSSEL DE ASSETS (Loop Infinito)
const assetsTrack = document.getElementById("assets-track");
const assetsPrev = document.getElementById("assets-prev");
const assetsNext = document.getElementById("assets-next");

let assetsIndex = 0;

function updateAssetsCarousel() {
  const cards = assetsTrack.querySelectorAll(".course-card");
  const cardWidth = cards[0].offsetWidth + 20;
  const totalCards = cards.length;

  // Movimento
  assetsTrack.style.transform = `translateX(-${assetsIndex * cardWidth}px)`;

  // LOOP INFINITO
  if (assetsIndex >= totalCards) {
    assetsIndex = 0;
    setTimeout(() => {
      assetsTrack.style.transition = "none";
      assetsTrack.style.transform = `translateX(0px)`;
      setTimeout(() => {
        assetsTrack.style.transition = "0.4s ease-in-out";
      }, 50);
    }, 400);
  }

  if (assetsIndex < 0) {
    assetsIndex = totalCards - 1;
    setTimeout(() => {
      assetsTrack.style.transition = "none";
      assetsTrack.style.transform = `translateX(-${assetsIndex * cardWidth}px)`;
      setTimeout(() => {
        assetsTrack.style.transition = "0.4s ease-in-out";
      }, 50);
    }, 400);
  }
}

assetsNext.addEventListener("click", () => {
  assetsIndex++;
  updateAssetsCarousel();
});

assetsPrev.addEventListener("click", () => {
  assetsIndex--;
  updateAssetsCarousel();
});

// Mostra o popup automaticamente ao entrar no site
window.addEventListener("load", () => {
  document.getElementById("popup-trilha").classList.remove("hidden");
});

// Fechar popup
document.getElementById("fechar-popup").addEventListener("click", () => {
  document.getElementById("popup-trilha").classList.add("hidden");
});
// Ir para trilha ao clicar no botão principal
const irTrilhaBtn = document.getElementById("btn-ir-trilha");
if (irTrilhaBtn) {
  irTrilhaBtn.addEventListener("click", () => {
    window.location.href = "trilha.html";
  });
}
// Dropdown "categorias"
const toggle = document.getElementById("categories-toggle");
const menu = document.getElementById("categories-menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("show");
});

// Fechar ao clicar fora
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.remove("show");
  }
});


