document.addEventListener('DOMContentLoaded', function () {
  const list = document.querySelector('.movies-grid');
  const form = document.querySelector('#add-movie form');

  
  const movieImages = {
    devara: 'devara.jpg',
    kalki: 'kalki.jpg',
    mathuvadalara: 'mathu.jpg',
    '3monkeys': 'monkeys.jpg',
    bestfriends: 'bestfriends.jpg'
  };

  
  list.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
      const card = e.target.closest('.movie-card');
      card.remove();
    }
  });

  
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = form.querySelector('input');
    const movieName = input.value.trim();
    if (!movieName) return;

    
    const key = movieName.toLowerCase().replace(/\s+/g, '');

    
    const imageFile = movieImages[key] || 'default.jpg';

    const card = document.createElement('div');
    card.classList.add('movie-card');
    card.innerHTML = `
      <img src="./images/${imageFile}" alt="${movieName}" />
      <div class="info">
        <h3>${movieName}</h3>
        <button class="delete">Delete</button>
      </div>
    `;
    list.appendChild(card);
    input.value = '';
  });
});


