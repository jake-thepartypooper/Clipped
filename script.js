document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("confirmation").textContent =
        "Thank you, " + name + "! Your message has been submitted.";
});

function clearForm() {
    document.getElementById("contactForm").reset();
    document.getElementById("confirmation").textContent = "";
}
//you could use a function to create a new object for each form entry, pushing each into an array (for records)
/*you could create separate JS(possibly with HTML) that links to this page, retrieving form data from each user's responses*/

function randomCharacter() {
    const characters = [
        "Sad",
        "Happy",
        "Sarah",
        "The Entity",
        "Apollo",
        "Misty",
        "Cheddar",
        "Jack",
        "Licorice",
        "Jake",
        "Sour",
        "Gamemaster"
    ];

    const randomIndex = Math.floor(Math.random() * characters.length);

    document.getElementById("randomResult").textContent =
        characters[randomIndex];
}