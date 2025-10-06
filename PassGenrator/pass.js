 
 let inputSlider = document.getElementById("inputslider");
    let sliderValue = document.getElementById("slidervalue");
    let passBox = document.getElementById("passbox");
    let lowercase = document.getElementById("lowercase");
    let uppercase = document.getElementById("uppercase");
    let numbers = document.getElementById("numbers");
    let symbols = document.getElementById("symbols");
    let genBtn = document.getElementById("getbtn");
    let copyIcon = document.getElementById("copyIcon");

    // Show current slider value
    sliderValue.textContent = inputSlider.value;
    inputSlider.addEventListener("input", () => {
      sliderValue.textContent = inputSlider.value;
    });

    genBtn.addEventListener("click", () => {
      passBox.value = generatePassword();
    });

    let lowerChars = "abcdefghijklmnopqrstuvwxyz";
    let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let allNumbers = "0123456789";
    let allSymbols = "~!@#$%^&*";

    function generatePassword() {
      let genPassword = "";
      let allChars = "";

      allChars += lowercase.checked ? lowerChars : "";
      allChars += uppercase.checked ? upperChars : "";
      allChars += numbers.checked ? allNumbers : "";
      allChars += symbols.checked ? allSymbols : "";

      if (allChars.length === 0) return "";

      for (let i = 1; i <= inputSlider.value; i++) {
        let char = allChars.charAt(Math.floor(Math.random() * allChars.length));
        genPassword += char;
      }
      return genPassword;
    }

    copyIcon.addEventListener("click", () => {
      if (passBox.value.length > 0) {
        navigator.clipboard.writeText(passBox.value);
        copyIcon.innerText = "check";
        copyIcon.title = "Password Copied";

        setTimeout(() => {
          copyIcon.innerText = "content_copy";
          copyIcon.title = "";
        }, 3000);
      }
    }); 

   