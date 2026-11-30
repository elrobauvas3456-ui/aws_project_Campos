const { index, getConn } = require('../../config');

const express = require('express');
const userRouter = express.Router();

userRouter.get("/getAll", async (req, res) => {
    const client = await getConn(req)
    const db = client.db()
    const mongo = db.collection(index)

    try {
        const body = await mongo.find().toArray()
        res.json(body)
        
    } catch (error) {
        console.log(error)
    }
})

userRouter.post("/create", async (req, res) => {
    const client = await getConn(req)
    const db = client.db()
    const mongo = db.collection(index)
    const value = req.body

    try {
        const result = await mongo.insertOne(value)
        console.log(result)
        res.json(result)
        
    } catch (error) {
        console.log(error)
    }
})

module.exports = userRouter