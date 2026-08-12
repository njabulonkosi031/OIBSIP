const yearElement = document.getElementById('year');

if (yearElement){
  yearElement.textContent = new Date().getFullYear();
}

const primaryButton = document.querySelector('.btn-primary');

if (primaryButton){
  primaryButton.addEventListener('click', () => {
    document.querySelector(#projects)?.scrollIntoView({ behavior: 'smooth' });
  });
}