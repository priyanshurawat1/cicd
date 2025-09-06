import  express  from "express"
import { prismaClient } from "@repo/db/prismaClient"

const app = express()
app.use(express.json())

app.get("/", (req,res) => {
    res.send("hi")
})

app.post("/signup",async (req,res) => {
    const { username,password } = req.body
    await prismaClient.user.create({
        data: {
            username,
            password
        }
    })
    
    res.json({
        message: "User created"
    })
})

app.listen(3001)