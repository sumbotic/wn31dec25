const express = require("express");
const cors = require("cors");
const {MongoClient, ObjectId} = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/ss", (req, res) => {
		const url = "mongodb+srv://sumitbotle2005_db_user:84cnI9dFvOqDY09g@cluster0.dgskize.mongodb.net/?appName=Cluster0";
		const con = new MongoClient(url);
		const db = con.db("wn31dec25");
		const coll = db.collection("student");
		const doc = {"name": req.body.name, "choice": req.body.choice};
		coll.insertOne(doc)
		.then(response => {
			res.send(response);
		})
		.catch(error => {
			res.send(error);
		});
	});

app.get("/gs", (req, res) => {
		const url = "mongodb+srv://sumitbotle2005_db_user:84cnI9dFvOqDY09g@cluster0.dgskize.mongodb.net/?appName=Cluster0";
		const con = new MongoClient(url);
		const db = con.db("wn31dec25");
		const coll = db.collection("student");
		coll.find().toArray()
		.then(response => {
			res.send(response);
		})
		.catch(error => {
			res.send(error);
		});
	});

app.delete("/ds", (req, res) => {
		const url = "mongodb+srv://sumitbotle2005_db_user:84cnI9dFvOqDY09g@cluster0.dgskize.mongodb.net/?appName=Cluster0";
		const con = new MongoClient(url);
		const db = con.db("wn31dec25");
		const coll = db.collection("student");
		const doc = {"_id": new ObjectId(req.body._id)};
		coll.deleteOne(doc)
		.then(response => {
			res.send(response);
		})
		.catch(error => {
			res.send(error);
		});
	});

app.listen(9000, () => {console.log("ready @ 9000");});