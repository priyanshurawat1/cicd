import { WebSocketServer } from "ws";
import { prismaClient } from "@repo/db/prismaClient"

const wss = new WebSocketServer({
    port: 3002
})

wss.on("connection",async (socket)=>{
    const res = await prismaClient.user.create({
        data:{
            username: Math.random().toString(),
            password: Math.random().toString(),
        }
    })
    socket.send("connected to the server")
})