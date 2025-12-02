// script.js

// Function to perform the search
function performSearch() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const searchResultsDiv = document.getElementById("searchResults");

  // Expanded sample data for searching
  const data = [
    "Virat Kohli is a famous cricketer.",
    "The Eiffel Tower is located in Paris, France.",
    "JavaScript is a popular programming language used for web development.",
    "The Great Wall of China stretches over 13,000 miles.",
    "ADITYA is your virtual assistant, designed to help with various tasks.",
    "Albert Einstein developed the theory of relativity.",
    "The Pacific Ocean is the largest and deepest ocean on Earth.",
    "Mount Everest is the tallest mountain in the world, standing at 8,848 meters.",
    "Leonardo da Vinci painted the famous artwork, the Mona Lisa.",
    "The capital of Japan is Tokyo.",
    "The Sahara Desert is the largest hot desert in the world.",
    "Python is another popular programming language known for its simplicity.",
    "The Amazon Rainforest is often referred to as the 'lungs of the Earth.'",
    "Neil Armstrong was the first person to walk on the Moon in 1969.",
    "New York City is also known as the Big Apple.",
    "The human brain has approximately 86 billion neurons.",
    "The speed of light is roughly 299,792 kilometers per second.",
    "Shakespeare wrote famous plays like 'Hamlet' and 'Romeo and Juliet'.",
    "Tesla is known for its electric cars and clean energy solutions.",
    "The Taj Mahal is a UNESCO World Heritage Site located in India.",
    "Chess is a strategic board game with a history dating back over 1,500 years.",
    "The Nile is the longest river in the world, flowing through northeastern Africa.",
    "Marie Curie won Nobel Prizes in both Physics and Chemistry.",
    "Soccer, or football, is the world's most popular sport.",
    "Google was founded by Larry Page and Sergey Brin in 1998.",
    "The Hubble Space Telescope was launched into orbit in 1990.",
    "Venus is the hottest planet in our solar system due to its thick atmosphere.",
    "The internet was originally developed for military purposes.",
    "There are 206 bones in the adult human body.",
    "Chocolate is made from cocoa beans, which come from cacao trees.",
    "The Blue Whale is the largest animal ever known to have lived on Earth.",
    "The Leaning Tower of Pisa is a famous architectural structure in Italy.",
    "Buddhism originated in India over 2,500 years ago.",
    "The Pyramids of Giza are some of the oldest structures in the world.",
    "English is one of the most widely spoken languages globally.",
    "Mars is often referred to as the 'Red Planet.'",
    "The Wright brothers are credited with inventing the first successful airplane.",
    "The Statue of Liberty was a gift from France to the United States.",
    "Honey never spoils and has been found in ancient Egyptian tombs.",
  ];

  // Filter results based on the query
  const results = data.filter((item) => item.toLowerCase().includes(query));

  // Display the results
  searchResultsDiv.innerHTML =
    results.length > 0
      ? results.map((item) => `<p>${item}</p>`).join("")
      : "<p>No results found</p>";
}
