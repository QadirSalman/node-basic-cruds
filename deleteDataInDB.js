const dbConnection = require('./mongoEnv')

const deleteData = async ()=>{
    let data = await dbConnection()

    let result = await data.deleteOne({name:'Product 1'})

    console.warn(result)
}

deleteData()