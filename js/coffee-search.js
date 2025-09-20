document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('coffee-search');
    const coffeeCards = document.querySelectorAll('.coffee-card');

    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();

        coffeeCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('.description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}); 
.coffee-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
    padding: 30px;
  }
  
  .coffee-card {
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 8px;
    width: 280px;
    text-align: center;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    padding: 20px;
    transition: transform 0.3s ease;
  }
  
  .coffee-card:hover {
    transform: translateY(-5px);
  }
  
  .coffee-card img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 5px;
    margin-bottom: 15px;
  }
  
  .coffee-card h3 {
    font-size: 1.2rem;
    margin: 10px 0 5px;
    color: #3e2723;
  }
  
  .coffee-card p {
    font-size: 0.95rem;
    color: #555;
    margin: 0 0 10px;
  }
  
  .coffee-card span {
    font-weight: bold;
    display: block;
    margin-bottom: 10px;
    color: #1b5e20;
  }
  
  .coffee-card button {
    padding: 8px 14px;
    background-color: #6d4c41;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  .coffee-card button:hover {
    background-color: #5d4037;
  }