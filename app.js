const {Telegraf}=require('telegraf')

const callai=require('./gemini')
let dotenv=require('dotenv')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi, there im a sece student bot')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.82696,77.06015)
})
bot.on('text',async (ctx)=>{
  
    let response = await callai(ctx.message.text)
    ctx.reply(response)
})
bot.launch()
console.log("bot started")