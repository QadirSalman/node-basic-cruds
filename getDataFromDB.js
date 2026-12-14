const dbConnection = require('./mongoEnv')

//Get Data of a Collection Method 1 (By Promise)
// dbConnection().then((resp)=>{
//     resp.find().toArray().then((data)=>{
//         console.log(data)
//     })
// })

//Get Data of a Collection Method 2 (By Async)
const main = async ()=>{
    let data = await dbConnection();
    data = await data.find().toArray();
    console.log(data);
}

main()