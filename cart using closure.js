function newCart(){
    let cart = [];

    return{
        "addToCart": function (item) {
            cart.push(item);
        },
        "clearCart": function() {
            cart = []
        },
        getCart: function () {
            return cart();
        }
    }
}

let dihcart = newCart();
cart.addToCart("laptop");
cart.addToCart("mobile");
cart.addToCart("charger");

console.log(cart.getCart());
cart.clearCart();
cart.addToCart("iPad");
cart.clearCart();
console.log(cart.getCart());

let cart1 = newCart();

