interface Vehicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}
 
class Voiture implements Vehicule{
make:string;
model: string;
year:number;

constructor  (make: string, model: string, year: number){
    this.make=make,
    this.model=model,
    this.year=year
}
start(): void {
    console.log("Car engine started");
  }

}

const V1 = new Voiture("Toyota", "Corolla", 2024);
console.log("make",V1.make);
console.log("model",V1.model);
console.log("year",V1.year);
V1.start();

 
