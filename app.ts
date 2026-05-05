// let username: string = "Michel Jackson"

// console.log(username)


// const greating = (year: number): void => {
//     console.log(Hello ${year})
// }

// greating(2026)


// let hobbies: Array<string | number | boolean> = ["reading", "sleeping", 2026, true, "coding"]

// let info: [string, number, boolean] = ["Tunisia", 2026, true]

// console.log(hobbies[1]);


// interfaces

// interface Student {
//     fullname: string,
//     age: number,
//     isGraduated: boolean
// }

// let student1: Student = {
//     fullname: "Michel Jackson",
//     age: 30,
//     isGraduated: false
// }

// const greating = (person: Student): void => {
//     console.log(Hello ${person.fullname}, you are ${person.age} years old and your graduation status is ${person.isGraduated})
// }

// greating(student1)




interface vehicle {
    make: string,
    model: string,
    year: number,
    start: () => void
}

class car implements vehicle {
    make: string
    model: string
    year: number
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start() {
        console.log("engine started!");
    }
}

let mycar = new car("ford", "fiesta", 2014)

console.log(mycar.make, mycar.model, mycar.year)
