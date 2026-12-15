import app from "./app.js";


app.listen(process.env.PORT,()=>{
    console.log(`application is running on port${process.env.PORT}`)
    
})