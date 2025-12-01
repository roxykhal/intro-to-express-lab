const express = require('express');

const app = express();

//Task: Create a route that responds to URLs like /greetings/<username-parameter>.
// Examples: Matches routes like /greetings/Christy or /greetings/Mathilda.
// Response: Include the username from the URL in the response, such as “Hello there, Christy!” or “What a delight it is to see you once more, Mathilda.”

app.get('/greetings/:username', (req, res) => {
    const username = req.params.username;
    const age = req.query.age;

  if(!age) {
    res.send('Error: You need to add your age');
  } else {
    res.send(`Your name is ${username} and your age is ${age}`)
  }
});

//http://localhost:3000/greetings/roxy?age=25

// Rolling the Dice
// Task: Set up a route to handle URLs following the pattern /roll/<number-parameter>.
// Examples: Matches routes like /roll/6 or /roll/20.

// Validation: If the parameter is not a number, respond with “You must specify a number.” For instance, /roll/potato should trigger this response.

//All values in Express are strings, so first you need to convert the param to a Number to check against it.
app.get('/roll/:limit', (req, res) => {
    const limit = Number(req.params.limit);

    if (isNaN(limit)) {
        res.send('You must specify a number');
    } else {
        return res.send(`You have rolled ${Math.floor(Math.random() * (limit))}`);
    }
});

//Math.floor(Math.random()

// 3. I Want THAT One!

// Task: Create a route for URLs like /collectibles/<index-parameter>.

app.get('/collectibles/:indexparameter', (req, res) => {
    const index = Number(req.params.indexparameter);

    const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

    // Validation: If the index does not correspond to an item in the array, respond with “This item is not yet in stock. Check back soon!”

    if (isNaN(index) || !collectibles[index]) {
    res.send('This item is not in stock')

    }

    const item = collectibles[index];
    // Response: Should describe the item at the given index, like “So, you want the shiny ball? For 5.95, it can be yours!” Include both the name and price properties.
    res.send(`You have selected the ${item.name}, and for ${item.price}, it can be yours!`);

    //could also write: 
    //res.send(`You selected ${collectibles[index].name} for ${collectibles[index].price}`);


});


// Filter Shoes by Query Parameters

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

  app.get('/shoes', (req, res) => {
    const type = req.query.type;
    const min = Number(req.query.min);
    const max = Number(req.query.max);

    //We don't want to override the existing array, so we will create a copy of it 

    let results = shoes;

// type: Shows only shoes of the specified type & show all shoes if not specific 

    if (type) { 
        results = results.filter(shoe => shoe.type === type);

    }

    if (min) {
        results = results.filter(shoe => shoe.price >= min);
    }


// max-price: Excludes shoes above this price.
    if(max) {
        results = results.filter(shoe => shoe.price <= max);
    }

    if(results.length === 0) {
        return res.send(shoes);
    }

    res.send(results);

  });

  app.listen(3000, () => {
    console.log('Listening on port 3000')
});

