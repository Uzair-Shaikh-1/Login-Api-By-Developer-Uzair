require('dotenv').config();
require('express-async-errors');

const express = require('express');
const app = express();
const connectDB = require("./db/connect")
const swagger = require("./swagger")
// middleware
app.use("/api-docs", swagger)
const mainrouter = require("./routes/main")
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');

// middleware
app.use(express.static('./public'));
app.use(express.json());

app.use("/api/v1", mainrouter)

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const PORT = process.env.PORT || 4000;

const start = async () => {
  try {

    await connectDB(process.env.MONGO_URI)
    console.log("connected to DB")
    app.listen(PORT, () =>
      console.log(`Server is listening on PORT ${PORT}...`)
    );
  } catch (error) {
    console.log(error);
  }
};

start();
