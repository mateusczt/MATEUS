document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");

  const revealItems = document.querySelectorAll(".reveal80");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("active"));
  }

  document.querySelectorAll("[data-toggle-panel]").forEach((button) => {
    const panel = document.getElementById(button.dataset.togglePanel);
    if (!panel) return;

    const originalName = panel.id === "curiosidades80" ? "Curiosidades" : "Hobbies";

    button.addEventListener("click", () => {
      const hidden = panel.classList.toggle("is-hidden");
      button.setAttribute("aria-expanded", String(!hidden));
      button.textContent = hidden ? `Revelar ${originalName}` : `Esconder ${originalName}`;
    });
  });

  const secretCard = document.querySelector("[data-secret-card]");
  if (secretCard) {
    const revealSecret = () => {
      const opened = secretCard.classList.toggle("is-open");
      secretCard.setAttribute("aria-expanded", String(opened));
    };

    secretCard.addEventListener("click", revealSecret);
    secretCard.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        revealSecret();
      }
    });
  }

  const projectData = {
    artefato: {
      title: "O Artefato Perdido",
      body: `
        <h3>O Artefato Perdido</h3>
        <p>Jogo desenvolvido na plataforma Construct. Alex adormece durante os estudos e desperta em um mundo inspirado no Egito Antigo, onde precisa explorar templos, piramides e desafios para descobrir uma forma de voltar para casa.</p>
        <p><strong>Tecnologia:</strong> Construct 3</p>
        <p><strong>Categoria:</strong> Aventura e Exploracao</p>
      `
    },
    multimidia: {
      title: "Aplicativo Multimidia Interativo",
      body: `
        <h3>Aplicativo Multimidia Interativo</h3>
        <p>Projeto desenvolvido em Processing sobre saude mental, redes sociais e doomscrolling. A proposta usa elementos visuais e interativos para representar a relacao entre consumo constante de conteudo, excesso de estimulos e bem-estar emocional.</p>
        <p><strong>Tecnologia:</strong> Processing</p>
        <p><strong>Categoria:</strong> Aplicativo Multimidia</p>
        <a class="download-button" href="aplicativo-multimidia.zip" download>Download ZIP</a>
      `
    }
  };

  const modal = document.querySelector("[data-project-modal]");
  const modalTitle = document.getElementById("project-modal-title");
  const modalBody = document.querySelector("[data-project-body]");
  const closeModal = document.querySelector("[data-project-close]");

  const openProject = (projectKey) => {
    const project = projectData[projectKey];
    if (!modal || !modalTitle || !modalBody || !project) return;

    modalTitle.textContent = project.title;
    modalBody.innerHTML = project.body;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeProject = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-project-open]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.projectOpen));
  });

  if (closeModal) closeModal.addEventListener("click", closeProject);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProject();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProject();
  });

  const digitalSection = document.querySelector(".digital00");
  const digitalCursor = document.querySelector(".digital-cursor");

  if (digitalSection && digitalCursor) {
    digitalSection.addEventListener("mousemove", (event) => {
      const rect = digitalSection.getBoundingClientRect();
      digitalCursor.style.left = `${event.clientX - rect.left}px`;
      digitalCursor.style.top = `${event.clientY - rect.top}px`;
    });
  }
});

