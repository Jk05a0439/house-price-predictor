// Very simple "ML-style" linear regression model.
// We treat this as if we trained it offline and are just using the learned weights here.

function getLocationFactor(location) {
switch (location) {
case "urban":
return 1.4; // more expensive
case "suburb":
return 1.1;
case "rural":
default:
return 0.8; // cheaper
}
}

// Base weights in "thousands of dollars"
const WEIGHTS = {
w0: 40, // base price 40k
wSqft: 0.12, // per sqft
wBedrooms: 15, // each bedroom
wBathrooms: 18, // each bathroom
wLocation: 60 // multiplied by locationFactor
};

function predictPrice(areaSqft, bedrooms, bathrooms, location) {
const locFactor = getLocationFactor(location);

// thousands of dollars
const priceK =
WEIGHTS.w0 +
WEIGHTS.wSqft * areaSqft +
WEIGHTS.wBedrooms * bedrooms +
WEIGHTS.wBathrooms * bathrooms +
WEIGHTS.wLocation * locFactor;

return priceK * 1000; // convert to full dollars
}

function formatCurrency(amount) {
return amount.toLocaleString("en-US", {
style: "currency",
currency: "USD",
maximumFractionDigits: 0
});
}

document.addEventListener("DOMContentLoaded", () => {
const form = document.getElementById("price-form");
const predictionEl = document.getElementById("prediction");

// Run once with default values
runPrediction();

form.addEventListener("submit", (event) => {
event.preventDefault();
runPrediction();
});

function runPrediction() {
const sqft = Number(document.getElementById("sqft").value);
const bedrooms = Number(document.getElementById("bedrooms").value);
const bathrooms = Number(document.getElementById("bathrooms").value);
const location = document.getElementById("location").value;

if (!sqft || sqft <= 0) {
predictionEl.textContent = "Please enter a valid area.";
return;
}

const price = predictPrice(sqft, bedrooms, bathrooms, location);
predictionEl.textContent = formatCurrency(price);
}
});
