const btn = document.querySelector("#new-quote");
const quote = document.querySelector('#quote')
const author = document.querySelector('#author');


const quotes = [{
    quote : "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author : "Nelson Mandela",
}, {
    quote : "The way to get started is to quit talking and begin doing.",
    author : "Walt Disney",
}, {
    quote : "Life is what happens when you're busy making other plans.",
    author : "John Lennon",
}, {
    quote : "The future belongs to those who believe in the beauty of their dreams.",
    author : "Eleanor Roosevelt",
}, {
    quote : "It does not matter how slowly you go as long as you do not stop.",
    author : "Confucius",
}, {
    quote : "You only live once, but if you do it right, once is enough.",
    author : "Mae West",
}, {
    quote : "In the end, we will remember not the words of our enemies, but the silence of our friends.",
    author : "Martin Luther King Jr.",
}, {
    quote : "The purpose of our lives is to be happy.",
    author : "Dalai Lama",
}, {
    quote : "Get busy living or get busy dying.",
    author : "Stephen King",
}, {
    quote : "You have within you right now, everything you need to deal with whatever the world can throw at you.",
    author : "Brian Tracy",
}]

   btn.addEventListener('click', function() {
    let random = Math.floor(Math.random() * quotes.length)

    quote.innerHTML = quotes[random].quote
    author.innerHTML = quotes[random].author
    
    
   })
