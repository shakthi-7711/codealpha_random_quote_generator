
const quotes = [
    {
        text: "Believe in yourself and all that you are.",
        author: "Christian D. Larson"
    },
    {
        text: "The future depends on what you do today.",
        author: "Mahatma Gandhi"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Anonymous"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Every day is a new beginning.",
        author: "Anonymous"
    }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const button = document.getElementById("newQuote");

let previousIndex = -1;

function generateQuote() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === previousIndex && quotes.length > 1);

    previousIndex = randomIndex;

    quoteElement.textContent = `"${quotes[randomIndex].text}"`;
    authorElement.textContent = `— ${quotes[randomIndex].author}`;
}

button.addEventListener("click", generateQuote);
