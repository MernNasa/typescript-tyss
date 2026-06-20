
import express  from "express"
import type {Request,Response} from "express"
const app=express()

app.use(express.json())

app.get("/",(req:Request,res:Response)=>{
    res.send("Hello users from typescript")

})

app.listen(8080,()=>{
    console.log("server is running")
})