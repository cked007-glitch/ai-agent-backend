const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/message", (req, res) => {
  res.json({ message: "Backend successfully connected to frontend!" });
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
