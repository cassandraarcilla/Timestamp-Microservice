// index.js
const express = require("express");
const cors = require("cors");

const app = express();

// enable CORS so FCC can test
app.use(cors({ optionsSuccessStatus: 200 }));

// root endpoint
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

// timestamp API
app.get("/api/:date?", (req, res) => {
  let dateParam = req.params.date;
  let date;

  // case: no date → current time
  if (!dateParam) {
    date = new Date();
  } else {
    // case: only numbers → unix timestamp
    if (/^\d+$/.test(dateParam)) {
      date = new Date(parseInt(dateParam));
    } else {
      date = new Date(dateParam);
    }
  }

  // case: invalid date
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // valid response
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// listen on port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
