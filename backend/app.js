var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const cors = require("cors");
const bodyparser = require("body-parser");
const mongoose = require("mongoose");
const FirstRoutes = require("./Router/VedaRoute");

var app = express();
mongoose
  .connect(
    "mongodb+srv://Bhanu:1@cluster0.pjmamt0.mongodb.net/mydatabase?retryWrites=true&w=majority"
  )
  .then((result) => {
    console.log("Connected Successfully");
  })
  .catch((err) => {
    console.log(err);
  });

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");
app.use(cors());
app.use(bodyparser());

app.use("/", FirstRoutes);

// app.get("/testing",function(req,res)
// {
//   // console.log("hai");
//   res.send("<h1>getjgheg</h1>");

// });
// app.listen(9000, () => {
//   console.log("Bhanu Server Started");
// });

app.listen(9000, () => {
  console.log("Server Connceted to 9000 Port Successfuly");
});
// app.listen(9001,function()
// {
//   console.log("Bhanu Server Started");

// });

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
