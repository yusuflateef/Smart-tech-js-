let collectionOfBag= {
    "name": "Packbag",
    "type": "Travel Bag",
    "capacity": "40L",
    "color": "Blue",
    "material": "Nylon",
    "features": ["Water-resistant", "Multiple compartments", "Padded straps"],
    "charger": function() {
        console.log("Charger is available");
    }
} //

// human
let human = {
    "name": "John Doe",
    "age": 30,
    'Complexion': "Fair",
    "height": "5.9 feet",
    "weight": "75 kg",
    "occupation": "Software Engineer"
} // object


// access object properties using dot notation
//console.log("Human height:", human.height);

// access weight using bracket notation
//console.log("Human weight:", human.weight);

// access human obj using bracket notation
//console.log("Human age:", human['age']);

//access object using spread operator
let humanCopy = {...human};
console.log("Human Copy:", humanCopy);

// access object using destructuring
let {name, age, occupation, Complexion} = human;
console.log("Name:", name);
console.log("Age:", age);
console.log("Occupation:", occupation);
console.log("Complexion:", Complexion);
let story = `My name is ${name}. I am ${age} years old with a ${Complexion} complexion. I work as a ${occupation}.`;
console.log(story);

let { features,charger} = collectionOfBag;

for(let i=0; i<features.length; i++){
    console.log(`Feature ${i}:`, features[i]);
}
charger();