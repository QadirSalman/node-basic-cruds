//These both are same but is different in presentation
// const MongoClient = require('mongodb').MongoCLient
const {MongoClient} = require('mongodb')
const url = 'mongodb://localhost:27017'
const database = 'e_comm'
const client = new MongoClient(url)

//Get Data of a Collection
async function getData(){
    let result = await client.connect()
    let db = result.db(database)
    let collection = db.collection('products')
    let response = await collection.find({}).toArray()
    console.log(response)
}

getData()