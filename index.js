var Voiture = /** @class */ (function () {
    function Voiture(make, model, year) {
        this.make = make,
            this.model = model,
            this.year = year;
    }
    Voiture.prototype.start = function () {
        console.log("Car engine started");
    };
    return Voiture;
}());
var V1 = new Voiture("Toyota", "Corolla", 2024);
console.log("make", V1.make);
console.log("model", V1.model);
console.log("year", V1.year);
V1.start();
