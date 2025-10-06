// const input = document.getElementById('inputbox');
// const buttons = document.querySelectorAll('button');

// let string = "";
// let arr = Array.from(buttons);
// arr.forEach(button => {
//     button.addEventListener('click', (e) => {
//         const btn = e.target.innerHTML;

//         if (btn === "=") {
//             try {
//                 string = eval(string);
//                 input.value = string;
//             } catch (err) {
//                 input.value = "Error";
//                 string = "";
//             }
//         }
//         else if (btn === "AC") {
//             string = "";
//             input.value = string;
//         }
//         else if (btn === "DL") {
//             string = string.slice(0, -1);
//             input.value = string;
//         }
//         else {
//             string += btn;
//             input.value = string;
//         }
//     });
// });


const buttons = document.querySelectorAll('#button')
const input = document.querySelector('#inputbox')
let string = "";
let arr = Array.from(buttons)
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        const btn = e.target.innerHTML;
        if (btn === "=") {
            try {
                string = eval(string)
                input.value = string;

            } catch (error) {
                string = "";
                input.value = "Error";

            }
        } else if (btn === "AC") {
            string = "";
            input.value = string;
        }
        else if (btn === "DL") {
            string = string.slice(0, -1);
            input.value = string;
        }
        else {
            string += btn;
            input.value = string;
        }
    })
});
