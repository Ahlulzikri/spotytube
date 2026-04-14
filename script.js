function searchMusic() {
  let input = document.getElementById('searchInput').value.toLowerCase();
  let cards = document.querySelectorAll('.music-card');

  cards.forEach(card => {
    let title = card.querySelector('h2').textContent.toLowerCase();

    if (title.includes(input)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}