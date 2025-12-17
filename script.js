// Carousel
let slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index){
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

function nextSlide(){
  currentSlide = (currentSlide +1) % slides.length;
  showSlide(currentSlide);
}

setInterval(nextSlide, 3000);

// Add to Cart
let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    cartDisplay.textContent = cartCount;
    alert('Product added to cart!');
  });
});

// Filter Products
const filter = document.getElementById('priceFilter');
filter.addEventListener('change', () => {
  const value = filter.value;
  document.querySelectorAll('.product-card').forEach(card => {
    if(value === 'all' || card.dataset.price === value){
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});


