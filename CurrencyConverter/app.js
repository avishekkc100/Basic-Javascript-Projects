import {countryList} from "./codes.js";
let arrayCountryList = Object.entries(countryList);
let selectFrom = document.querySelector("#from-currency");
let selectTo = document.querySelector("#to-currency");
// Remove all existing options first
selectFrom.innerHTML = "";
selectTo.innerHTML = "";

let fromcurrency = "usd";
let tocurrency = "npr";


for (let [currency, country] of arrayCountryList) {
  let options = document.createElement("option");
  options.value = country;
  options.text = currency;
  selectFrom.add(options);
  if(options.value === "US"){
    options.selected = true;
    console.log("us selected");
    
  }
  let optionsTo = document.createElement("option");
  optionsTo.value = country;
  optionsTo.text = currency;
  selectTo.add(optionsTo);
  if(optionsTo.value === "NP"){
    optionsTo.selected = true;
  }
}


let fromCurrency = document.querySelector("#from-currency");
fromCurrency.addEventListener("change", function () {
 let fromCurrencyCode = this.options[this.selectedIndex].text.toLowerCase();
  let fromCountryCode = this.value;
  let flagImg = document.querySelector(".flagFrom");
  flagImg.innerHTML= `<img src="https://flagsapi.com/${fromCountryCode}/flat/64.png"></img>`
  fromcurrency = fromCurrencyCode;
  
});

let toCurrency = document.querySelector("#to-currency");
toCurrency.addEventListener("change", function () {
 let toCurrencyCode = this.options[this.selectedIndex].text.toLowerCase();
  let toCountryCode = this.value;
  let flagImg = document.querySelector(".flagTo");
  flagImg.innerHTML= `<img src="https://flagsapi.com/${toCountryCode}/flat/64.png"></img>`;
  tocurrency = toCurrencyCode;
  
  
});


async function getData(enteredAmount) {
  let BASE_URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromcurrency}.json`;
  let response = await fetch(BASE_URL);
  let data = await response.json();
  let convertedAmount = (data[fromcurrency][tocurrency] * enteredAmount).toFixed(2);
  let toAmount = document.querySelector("#to-amount");
  toAmount.value = convertedAmount;
  console.log(convertedAmount);
}

let enteredamount = document.querySelector("#from-amount");
enteredamount.addEventListener("input", function(){
  let enteredAmount= this.value;
  if(enteredAmount==="" || enteredAmount<1){
    enteredAmount="1";
  }
  getData(enteredAmount);
});

