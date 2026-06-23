/*-------------------------------- Part 1 --------------------------------*/

const mainTitle = document.querySelector("#main-title");
mainTitle.textContent = "Welcome to the Cozy Cafe";
mainTitle.style.textAlign = "center";

/*-------------------------------- Part 2 --------------------------------*/

const backgroundColorButton = document.querySelector("#bg-color-btn");

backgroundColorButton.addEventListener("click", () => {
  document.body.style.backgroundColor = "bisque";
});

/*-------------------------------- Part 3 --------------------------------*/

const quoteOfTheDay = document.querySelector("#quote-of-the-day");
quoteOfTheDay.textContent = "Life happens, coffee helps.";

/*-------------------------------- Part 4 --------------------------------*/

const highlightTitles = document.querySelectorAll(".highlight-title");

highlightTitles.forEach((title) => {
  title.style.fontStyle = "italic";
});

/*-------------------------------- Part 5 --------------------------------*/

const pastMenuItems = document.querySelector("#past-menu-items");
const newPastMenuItem = document.createElement("li");

newPastMenuItem.textContent = "Rose Cake";
pastMenuItems.appendChild(newPastMenuItem);

/*-------------------------------- Part 6 --------------------------------*/

const cafeSpecialties = document.querySelector("#cafe-specialties");
const newCafeSpecialty = document.createElement("li");

newCafeSpecialty.textContent = "Karak Tea";
cafeSpecialties.appendChild(newCafeSpecialty);

/*-------------------------------- Part 7 --------------------------------*/

const blogs = document.querySelector("#blogs");
const newBlogPost = document.createElement("div");
const newBlogTitle = document.createElement("h3");
const newBlogText = document.createElement("p");

newBlogPost.classList.add("blog-post");
newBlogTitle.textContent = "Karak Tea Tasting Event";
newBlogText.textContent = "Guests sampled warm karak tea blends and voted for their favorite cafe spice mix.";

newBlogPost.appendChild(newBlogTitle);
newBlogPost.appendChild(newBlogText);
blogs.appendChild(newBlogPost);
