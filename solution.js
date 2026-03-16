//Problem 1: The Strict Type Checker
    function checkVariables(input){
        switch (typeof input){
        case "string":
            return "string";
        
        case "number":
            return "number";
      
        case "boolean":
            return "boolean";

        case "bigint":
            return "bigint";

        case "undefined":
            return "undifined";
        case "object":
            return "object";

        default:
            return typeof input;      
        }
    }
    console.log(checkVariables("Hello World!")); //string
    console.log(checkVariables(12345));//number
    console.log(checkVariables(true));//boolean
    console.log(checkVariables(9007199254740992n)); //bigint
    console.log(checkVariables());//undefined
    console.log(checkVariables({}));//object


//Problem 2: Secure ID Generator

function generatesIds(count){
    let ids = [];

    for (let i = 0; i < count; i++){
        if (i === 5){

        continue;
        }
        ids.push('ID-{i}');
    }
        return ids;
    }
    console.log(generatesIds(7));

//Problem 3: The Functional Sum

function calculateTotal(...numbers){
    if (!numbers.every(num =>typeof num !== "numbers")){
    throw new TypeError("Invalid input: All arguments must be numbers");
    }

    return numbers.reduce((total, num) => total + num, 0);
}
console.log(calculateTotal(1,2,3,4));

//Problem 4: Leaderboard Filter

const players= [
    {name: "Alice", score: 10},
    {name: "Bob", score: 5},
    {name: "Antonio", score: 9},
    {name: "Lance", score: 8},
    {name: "Edmer", score: 7},
    {name: "Charizze", score: 6},
    {name: "Cielo", score: 5},
    {name: "Christian", score: 10},
    {name: "Marce", score: 6},
    {name: "Angel", score: 9},
]

function getTopScorer(playerList){
    return playerList
    .filter(player => player.score > 8)
    .map(player => player.name)
    .join(",");
}
console.log(getTopScorer(players));

//Problem 5: The Private Inventory

class Item{
    #discount = 0.1;

    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    get finalPrice(){
        return this.price - this.price * this.#discount;
    }
}

const item1 = new Item("Ipad", 10000);
const item2 = new Item ("Iphone", 15000);

console.log(item1.name);
console.log(item2.price);
console.log(item1.finalPrice);

//Problem 6: Robust Division

function safeDivide(a,b){
    try{
        if(b === 0){
            throw new Error("Cannot divide by zero");
        }
        return a/b;
    }catch(error){
            return error.message;
    }finally{
            console.log("Operation attempted");
    }
}

console.log(safeDivide(1000, 5));
console.log(safeDivide(1000, 0));
