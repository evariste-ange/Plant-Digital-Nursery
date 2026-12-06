//bouton

const btnTop = document.getElementById("btn-top");

window.addEventListener("scroll", () => {
  btnTop.classList.toggle("visible", window.scrollY > 1000);
});

btnTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//CAROUSSEL

const images = document.querySelectorAll(".image");

const precedent = document.querySelector("#precedent");
const suivant = document.querySelector("#suivant");

let indexActuel = 0;

// Afficher une image
function afficherImage(index) {
  images.forEach((image) => {
    image.classList.remove("active");
  });

  images[index].classList.add("active");
}

// Image suivante
suivant.addEventListener("click", () => {
  indexActuel++;

  if (indexActuel >= images.length) {
    indexActuel = 0;
  }

  afficherImage(indexActuel);
});

// Image précédente
precedent.addEventListener("click", () => {
  indexActuel--;

  if (indexActuel < 0) {
    indexActuel = images.length - 1;
  }

  afficherImage(indexActuel);
});

//anim image especs

// Sélectionner les deux catégories d'images
const imageA = document.querySelectorAll(
  ".image-anim-droite, #image-anim-gauche",
);

// Créer l'observateur
const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Déclencher l'animation
        entry.target.classList.add("visible");

        // Arrêter l'observation
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  },
);

// Observer toutes les images
imageA.forEach((image) => {
  observer.observe(image);
});
