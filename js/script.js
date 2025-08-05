function showPopup(imgSrc, name, price, quantity, quality) {
  document.getElementById('popupImg').src = imgSrc;
  document.getElementById('dishName').textContent = name;
  document.getElementById('dishPrice').textContent = price;
  document.getElementById('dishQuantity').textContent = quantity;
  document.getElementById('dishQuality').textContent = quality;

  document.getElementById('popupCard').style.display = 'flex';
  document.body.classList.add('popup-active');

  // Show details after 1 second
  setTimeout(() => {
    document.getElementById('popupDetails').style.display = 'block';
  }, 1000);
}

function hidePopup() {
  document.getElementById('popupCard').style.display = 'none';
  document.getElementById('popupDetails').style.display = 'none';
  document.body.classList.remove('popup-active');
}
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const dishCards = document.querySelectorAll(".dish-card");

  searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase();
    let found = false;

    dishCards.forEach(card => {
      const dishName = card.querySelector("p").textContent.toLowerCase();

      if (dishName.includes(query)) {
        card.style.display = "inline-block";
        found = true;
      } else {
        card.style.display = "none";
      }
    });

    // Agar dish nahi mili to popup show karo
    const popup = document.getElementById("popupMessage");
    if (!found && query.trim() !== "") {
      popup.style.display = "block";

      setTimeout(() => {
        popup.style.display = "none";
      }, 3000);
    }
  });
});
