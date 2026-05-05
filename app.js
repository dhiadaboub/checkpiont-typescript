"use strict";
// let username: string = "Michel Jackson"
class car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("engine started!");
    }
}
let mycar = new car("ford", "fiesta", 2014);
console.log(mycar.make, mycar.model, mycar.year);
