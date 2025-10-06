
const showResults = document.getElementById('showResults')
const showPopup = document.getElementById('showpopup')
const form = document.getElementById('bmiForm');

form.addEventListener('submit', function(e){
  e.preventDefault();
   const height = parseFloat(document.getElementById('height').value)
   const weight = parseFloat(document.getElementById('weight').value)

   if(isNaN(height) || height<=0){
    showResults.textContent = "❌ Please Enter a Valid Height"
   } else if(isNaN(weight)|| weight <= 0) {
    showResults.textContent = " ❌ Please Enter a Valid Weight"
   }
   else{
    const bmi = parseFloat((weight / ((height * height)/10000)).toFixed(2));
    showResults.textContent = ` ✅ Your BMI is ${bmi}`;
    if(bmi >= 18.5 && bmi <=25){
      showPopup.textContent = "Great, You are in Normal range"
    }
    else if(bmi< 18.5){
      showPopup.textContent = "You are underweight, Kuch khaya piya kro";
    }
    else {
      showPopup.textContent = "You are overweight, Exercise krna chalu kr de! "
    }

   }

})


