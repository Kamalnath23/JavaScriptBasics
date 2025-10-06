// Apply transformations and calculations to array elements, and filter elements based on a condition
//You have an array called productPrices with various product prices.
//Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.
//Use the filter method to create a new array called affordableProducts containing only products priced below $50
//Calculate the total cost of all items in the affordableProducts array using the reduce method.

let productPrices = [12.34, 56.21, 100, 50, 25.67, 77, 80, 97,105];
console.log("Original price "+productPrices);
let discountedPrices = productPrices.map(productPrices => productPrices - (0.1 * parseInt(productPrices)));
console.log("Discounted price "+discountedPrices);

let affordableProducts = productPrices.filter(productPrices => productPrices < 50);
console.log("affordable product price " + affordableProducts);

let TotalCostOfAffordableProducts = productPrices.filter(productPrices => productPrices<50 ).reduce((acc, val) => acc+val, 0);
console.log("total cost of affordable product price "+TotalCostOfAffordableProducts);