const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("WhatsApp Bot is Running!");
}); view one Whatsapp video photo 


app.listen(3000, () => {
  console.log("Bot Started!");
});
