import express from "express";
import cors from "cors";
import { MongoClient, ObjectId, ServerApiVersion } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

import admin from "firebase-admin";
const decoded = Buffer.from(process.env.FB_SERVICE_KEY, "base64").toString(
  "utf8"
);
const serviceAccount = JSON.parse(decoded);
/* const serviceAccount = "./blog.json"; */
/* const serviceAccount = "./blog.json"; */
// index.js

const app = express();
//Blog-Project
//nHo8cDzFuUulNIUu
//middleware
app.use(cors());
app.use(express.json());

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const PORT = process.env.PORT || 5050;
//

//firebase middleware with fireBase token
const fireBaseVerifyToken = async (req, res, next) => {
  const authorization = req.headers.authorization;
  console.log(authorization);
  if (!authorization) {
    return res
      .status(401)
      .json({ status: false, message: "UnAuthorized User" });
  }

  const token = authorization.split(" ")[1];

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    /*      console.log("inside token",decoded); */
    req.token_email = decoded.email;
    next();
  } catch (error) {}
};

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(process.env.uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
   /*  await client.connect(); */

    const db = client.db("blogs");
    const usersCollection = db.collection("users");
    const addBlogsCollection = db.collection("addBlogs");

    //user
    app.post("/users", async (req, res) => {
      const reqBody = req.body;
      const email = reqBody.email;
      const existUser = await usersCollection.findOne({ email: email });
      if (existUser) {
        return res.json({ status: false, message: "User Exist" });
      }
      const result = await usersCollection.insertOne(reqBody);
      res
        .status(200)
        .json({ status: true, result, message: "User Created SuccessFull" });
    });

    app.post("/blogs", fireBaseVerifyToken, async (req, res) => {
      const reqBody = req.body;
   reqBody.createdAt=new Date();
      const result = await addBlogsCollection.insertOne(reqBody);
      res
        .status(200)
        .json({ status: true, result, message: "Blog Created SuccessFull" });
    });

 app.get("/allblogs", async (req, res) => {

   const result = await addBlogsCollection.find().toArray();
   res.status(200).json(result);
 });
     app.get("/allblogsSorted", async (req, res) => {
       const result = await addBlogsCollection
         .find()
         .sort({ createdAt: -1 }).limit(6)
         .toArray();
       res.status(200).json(result);
     });

 app.get("/blogsByUser", fireBaseVerifyToken, async (req, res) => {
  
   const email = req.query.email;
   const query = {};
   if (email) {
     query.email = email;
   }
   const result = await addBlogsCollection.find(query).toArray();

   res.send(result);
 });

  app.delete("/blogsByUser/:id", fireBaseVerifyToken, async (req, res) => {
    const id = req.params.id;
    const idMatched = { _id: new ObjectId(id) };

    const result = await addBlogsCollection.deleteOne(idMatched);

    res.send(result);
  });

    // Send a ping to confirm a successful connection
  /*   await client.db("admin").command({ ping: 1 }); */
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    /*    await client.close(); */
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("surver is running");
});
app.listen(PORT, () => {
  console.log(`app is running in ${PORT} port`);
});
