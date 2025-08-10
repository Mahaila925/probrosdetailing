// Sample customer reviews data
const reviews = [
  {
    name: "John D.",
    text: "Amazing service! My car looks brand new.",
  },
  {
    name: "Sara K.",
    text: "Professional and reliable. Highly recommended!",
  },
  {
    name: "Mike L.",
    text: "Quick and thorough detailing. Great experience.",
  },
];

// Function to load reviews dynamically
function loadReviews() {
  const container = document.getElementById("reviews-container");
  reviews.forEach((review) => {
    const reviewDiv = document.createElement("div");
    reviewDiv.className = "review";
    reviewDiv.innerHTML = `<strong>${review.name}</strong><p>${review.text}</p>`;
    container.appendChild(reviewDiv);
  });
}

// Call the function when page loads
window.onload = loadReviews;