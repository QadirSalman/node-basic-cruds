const fs = require('fs')
const path = require('path')
const dirName = path.join(__dirname,'crud')
const filePath = `${dirName}/createFile.txt`

//Create File
// for(i=0;i<5;i++){
//     fs.writeFileSync(`${dirName}/createFile${i}.txt`,'New File')
// }
fs.writeFileSync(`${dirName}/createFile.txt`,'New File')

// Read File
// fs.readFile(filePath,"utf-8",(err,item)=>{
//     if(!err) console.log(item);
// })

//Remove File
// fs.unlinkSync(filePath)

// Update File
// fs.appendFileSync(filePath,"sadadadads")

// Rename File
fs.rename(filePath,`${dirName}/xxx.txt`,(err)=>{
    if(!err) console.log("done");
})

