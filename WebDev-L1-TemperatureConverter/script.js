const form = document.getElementById("converter-form");
const inputField = document.getElementById("temperature-input");
const inputUnit = document.getElementById("input-unit");
const validationMessage = document.getElementById("validation-message");
const resultGrid = document.getElementById("result-grid");

const ABSOLUTE_ZERO = {
  celsius: -273.15,
  fahrenheit: -459.67,
  kelvin: 0,
};

function isValidNumeric(value){
  return /^-?\d*\.?\d+$/.test(value.trim());
}

function formatValue(value){
  return Number(value).toFixed(2);
}

function toCelsius(value, unit){
  switch (unit){
    case "fahrenheit":
      return ((value - 32) * 5) / 9;
    case 'kelvin':
      return value - 273.15;
    default:
      return value;
  }
}

function toFahrenheit(value, unit){
  switch (unit){
    case "celsius":
      return ((value * 9) / 5) + 32;
    case "kelvin":
      return ((value - 273.15) * 9) / 5 + 32;
    default:
      return value;
  }
}

function toKelvin(value, unit){
  switch (unit){
    case "celsius":
      return value + 273.15;
    case "fahrenheit":
      return ((value - 32) * 5) / 9 + 273.15;
    default:
      return value;
  }
}

function checkAbsoluteZeroViolation(value, unit){
  const threshold = ABSOLUTE_ZERO[unit];
  return value < threshold;
}

function renderResults(celsius, fahrenheit, kelvin){
  resultGrid.innerHTML = `
  <article class="result-card">
    <strong>Celsius</strong>
    <span>${formatValue(celsius)} °C</span>
  </article>
  
  <article class="result-card">
    <strong>Fahrenheit</strong>
    <span>${formatValue(fahrenheit)} °F</span>
  </article>
  
  <article class="result-card">
    <strong>Kelvin</strong>
    <span>${formatValue(kelvin)} K</span>
  </article>
  `;
}

function resetMessage(){
  validationMessage.textContent = "";
  validationMessage.className = "validation-message";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  resetMessage();

  const rawValue = inputField.value;
  if (!rawValue.trim()){
    validationMessage.textContent = "Please enter a temperature value.";
    validationMessage.classList.add("error");
    resultGrid.innerHTML = "";
    return;
  }

  if (!isValidNumeric(rawValue)){
    validationMessage.textContent = "Please enter a valid number.";
    validationMessage.classList.add("error");
    resultGrid.innerHTML = "";
    return;
  }

  const numericValue = parseFloat(rawValue);
  const unit = inputUnit.value;
  if (checkAbsoluteZeroViolation(numericValue, unit)){
    validationMessage.textContent = "Absolute zero violation: values cannot be below -273.15 °C (0 K).";
    validationMessage.classList.add("error");
    resultGrid.innerHTML = "";
    return;
  }

  const celsius = toCelsius(numericValue, unit);
  const fahrenheit = toFahrenheit(numericValue, unit);
  const kelvin = toKelvin(numericValue, unit);

  renderResults(celsius, fahrenheit, kelvin);
  validationMessage.textContent = "Conversion complete.";
  validationMessage.classList.add("success");
});

inputField.addEventListener("input", () => {
  const rawValue = inputField.value.trim();
  if (!rawValue){
    resetMessage();
    resultGrid.innerHTML = "";
    return;
  }

  if (!isValidNumeric(rawValue)){
    validationMessage.textContent = "Please enter a valid number.";
    validationMessage.classList.add("error");
    resultGrid.innerHTML = "";
  } else {
    resetMessage();
  }
})