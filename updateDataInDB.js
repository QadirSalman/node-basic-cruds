const dbConnection = require('./mongoEnv')

const update = async ()=>{
    let data = await dbConnection()

     let result = await data.updateOne(
        {name:"Product 1"},
        {
            $set:{price:500}
        }
     )
     console.warn(result)

}

update()
