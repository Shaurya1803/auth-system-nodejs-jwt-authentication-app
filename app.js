const express = require('express');
const app = express();
const userModel = require("./models/user");
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const path = require('path');
const jwt = require('jsonwebtoken');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());


app.get("/", (req, res) => {
    res.render('index');

});
app.post("/create", (req, res) => {
    let { username, email, password, age } = req.body;
    bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(password, salt, async function (err, hash) {
            let createdUser = await userModel.create({
                username,
                email,
                password: hash,
                age

            })


            let token = jwt.sign({ email }, "shhhhhhhhhh");
            res.cookie("token", token);
            res.send(createdUser);
        });
    });

});
app.get("/login", function (req, res) {
    res.render('login');
})
app.post("/login", async function (req, res) {
    let user = await userModel.findOne({ email: req.body.email });
    if (!user) return res.send("somethin went wrong");

    bcrypt.compare(req.body.password, user.password, function (req, result) {
        if (result) {
            let token = jwt.sign({email:  user.email }, "shhhhhhhhhh");
            res.cookie("token", token);
            res.send("yes you can login");
        }
        else res.send("something went wrong");

    })
})


app.listen(3000);

