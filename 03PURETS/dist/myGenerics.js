"use strict";
function identityOne(val) {
    return val;
}
function identityTwo(val) {
    return val;
}
function identityThree(val) {
    return val;
}
identityThree("3");
function identityFour(val) {
    return val;
}
identityFour({ brand: "test", type: 3 });
//// Arays in generics
function getSearchProducts(products) {
    // Do some database operations
    return products[3];
}
var getModeSearchProducts = function (products) {
    // Do some database operations
    var myIndex = 4;
    return products[myIndex];
};
//// constraints in generics
function anotherFunction(valOne, valTwo) {
    return {
        valOne: valOne,
        valTwo: valTwo
    };
}
anotherFunction(3, "4");
function anotherFunction2(valOne, valTwo) {
    return {
        valOne: valOne,
        valTwo: valTwo
    };
}
anotherFunction2(3, "4");
function databaseFunction(valOne, valTwo) {
    return {
        valOne: valOne,
        valTwo: valTwo
    };
}
var Sellable = /** @class */ (function () {
    function Sellable() {
        this.cart = [];
    }
    Sellable.prototype.addToCart = function (product) {
        this.cart.push(product);
    };
    return Sellable;
}());
