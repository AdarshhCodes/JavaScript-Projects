let btn = document.querySelector('#new-quote');
let quote = document.querySelector('.quote');
let person = document.querySelector('.person');
 

const quotes = [
    {
        quote: `"The best way to find yourself is to lose yourself in the service of others."`,
        person : `Mahatma Gandhi`
    },
    {
    quote: `"The only way to do great work is to love what you do."`,
    person: `Steve Jobs`
},
{
    quote: `"In the middle of every difficulty lies opportunity."`,
    person: `Albert Einstein`
},
{
    quote: `"Success is not final, failure is not fatal: It is the courage to continue that counts."`,
    person: `Winston Churchill`
},
{
    quote: `"Happiness is not something ready made. It comes from your own actions."`,
    person: `Dalai Lama`
},
{
    quote: `"What lies behind us and what lies before us are tiny matters compared to what lies within us."`,
    person: `Ralph Waldo Emerson`
},
{
    quote: `"Act as if what you do makes a difference. It does."`,
    person: `William James`
},
{
    quote: `"Believe you can and you're halfway there."`,
    person: `Theodore Roosevelt`
},
{
    quote: `"You must be the change you wish to see in the world."`,
    person: `Mahatma Gandhi`
},
{
    quote: `"Do not wait for leaders; do it alone, person to person."`,
    person: `Mother Teresa`
},
{
    quote: `"It always seems impossible until it's done."`,
    person: `Nelson Mandela`
},

];
 btn.addEventListener("click", function(){
    let random = Math.floor(Math.random() * quotes.length);
    quote.innerText = quotes[random].quote;
    person.innerText = quotes[random].person;
 })