const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();

app.use(cors({ origin: "http://localhost:3000" })); // allow Next dev server to access api
// parse requests of content-type: application/json
app.use(bodyParser.json());

// parse requests of content-type: applicatiion/x-www-urlencoded
app.use(bodyParser.urlencoded({ extended: true}));

// simple route
app.get("/", (req, res) => {
    res.json({message: "Welcome to bezkoder application."});
});

require("./app/routes/product.route")(app);
require("./app/routes/user.route")(app);

// set port, listen for requests
app.listen(5000, () => {
    console.log("server is rinning on port 5000.");
});


