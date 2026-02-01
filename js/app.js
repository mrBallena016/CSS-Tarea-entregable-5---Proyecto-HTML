document.addEventListener('DOMContentLoaded', () => {
  const personas = document.querySelectorAll('.persona-inner');
  const infoText = document.getElementById('info-text');
  const infoImg = document.getElementById('info-img');

  const info = [
    "Yolanda: Profesora de Matemáticas con doctorado",
    "Javier: Especialista en IA y robótica",
    "Salva: Experto en Ciberseguridad",
    "Alexis: Ingeniero de Software Senior",
    "Valentín: Diseñador UX/UI",
    "Elena: Profesora de Física Avanzada",
    "Teresa: Experta en Blockchain"
  ];

  const imgSrcs = [
    "img/persona1.png",
    "img/persona2.png",
    "img/persona3.png",
    "img/persona4.png",
    "img/persona5.png",
    "img/persona6.png",
    "img/persona7.png"
  ];
   let hideTimeout;

  personas.forEach((persona, index) => {
    persona.addEventListener('mouseenter', () => {
      clearTimeout(hideTimeout);

      infoText.textContent = info[index];
      infoImg.src = imgSrcs[index];
      infoImg.alt = info[index].split(':')[0];
      infoImg.classList.add('mostrar');
    });

    persona.addEventListener('mouseleave', () => {
      infoText.textContent = "";
      infoImg.classList.remove('mostrar');

      hideTimeout = setTimeout(() => {
        infoImg.src = "";
        infoImg.alt = "";
      }, 400);
    });
  });
});
