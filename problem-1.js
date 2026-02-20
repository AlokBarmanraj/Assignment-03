/*function signature/sample */
function newPrice(currentPrice, discount) {
    // Your code here
    if(typeof currentPrice !== "number" || typeof discount !== "number"){
        return "Invalid";
    }
    else if(discount <0 || discount > 100){
        return "Invalid"
    }
    const price = currentPrice * discount;
    const discountPrice = price / 100;
    const totalPrice = currentPrice - discountPrice;
    return totalPrice.toFixed(3);
}


