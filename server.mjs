import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.mjs";

const app = express();
const port = 3000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// user routes
app.use('/users', userRouter)


// mongodb connection

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://asrafaheem124_db_user:vXSS5nez@cluster0.awbelfz.mongodb.net/2307C1');
  console.log('MognoDb Connected Successfully.')
}

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
