const quoteEl = document.getElementById('quote');
const authorEl = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');
const copyBtn = document.getElementById('copy-quote');

// Fetch random quote from API
async function getQuote() {
  try {
    const res = await fetch('https://dummyjson.com/quotes/random');
    const data = await res.json();
    
    
    quoteEl.textContent = `${data.quote}`; 
    

    authorEl.textContent = `- ${data.author}`; 
    
   
    document.body.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 90%)`;
    
  } catch (err) {
    quoteEl.textContent = "Oops! Something went wrong.";
    authorEl.textContent = "";
    console.error(err);
  }
}

// Copy quote to clipboard
function copyQuote() {
  
  const text = `${quoteEl.textContent} ${authorEl.textContent}`;
  
  navigator.clipboard.writeText(text)
    .then(() => alert("Quote copied to clipboard!"))
    .catch(err => console.error(err));
}

// Event listeners
newQuoteBtn.addEventListener('click', getQuote);
copyBtn.addEventListener('click', copyQuote);

getQuote();