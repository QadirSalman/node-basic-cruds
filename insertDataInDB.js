const dbConnection = require('./mongoEnv')

const insert = async ()=>{
    const db = await dbConnection()
    const product = [
        {
            name: "P4",
            price: 1000,
            contact: 100
        },
        {
            name: "P5",
            price: 1000,
            contact: 100
        },
        {
            name: "P6",
            price: 1000,
            contact: 100
        }
    ];
    const result = await db.insertMany(product);
    if(result.acknowledged){
        console.log("Data Inserted")
    }
}

insert()