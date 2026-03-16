const { Telegraf, Markup } = require("telegraf");
const fs = require("fs");
const axios = require("axios");
const config = JSON.parse(fs.readFileSync("./config.json"), null, 2);
const bot = new Telegraf(config.token)

const reply = async (ctx, text, id) => {
  await ctx.replyWithHTML(`<blockquote>${text.trim()}<a href="https://files.catbox.moe/vdikn9.jpg">&#8203;</a></blockquote>`, {
    reply_to_message_id: id
  })
}

bot.on("text", async (ctx) => {
  const body = (
    ctx.message.text ? ctx.message.text : ""
  );
  const prefa = ["", "!", ".", ",", "🐤", "🗿"];
  const prefix = prefa ? /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi.test(body) ? body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi)[0] : "" : prefa ?? prefa;
  const isCmd = body.startsWith(prefix) ? true : false
  const command = isCmd ? body.slice(prefix.length).trim().split(' ').shift().toLowerCase() : "";
  const messId = ctx.message.message_id;
  
  switch(command) {
    case "start": {
      reply(ctx, `Hi ${ctx.from.first_name}, What do i can help you?`, messId);
    }
    break;
    case "restart": {
      reply(ctx, "Restarting bot...", messId);
      await new Promise((z) => setTimeout(z, 3000)); // Todo: delay 1s before restartin'
      process.exit(1);
    }
    break;
    case "meid": {
      reply(
        ctx,
        `Telegram Info\n` +
        `Id: ${ctx.from.id}\n` +
        `Username: @${ctx.from.username || "\0"}\n` +
        `First name: ${ctx.from.first_name || "\0"}\n` +
        `Last name: ${ctx.from.last_name || "\0"}\n`,
        messId
      );
    }
    break;
  }
})

bot.launch()