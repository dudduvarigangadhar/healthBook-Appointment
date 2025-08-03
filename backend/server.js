const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const doctorsRouter = require("./routes/doctors.js");
const appointmentsRouter = require("./routes/appointments.js");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 6001;

app.use(cors());
app.use(bodyParser.json());

app.use("/doctors", doctorsRouter);
app.use("/appointments", appointmentsRouter);



app.get("/", (req, res) => res.send({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`Healthcare API running on http://localhost:${PORT}`);
});
