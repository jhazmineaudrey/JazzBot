import { App } from "@slack/bolt"
import { config } from "dotenv";

const envResult = config();

console.log("ENV DIAGNOSTICS:", {
    cwd: process.cwd(),
    dotenvError: envResult.error?.message,
    parsedKeys: Object.keys(envResult.parsed ?? {}),
    botToken: !!process.env.SLACK_BOT_TOKEN,
    signingSecret: !!process.env.SLACK_SIGNING_SECRET,
    channelID: !!process.env.CHANNEL_ID,
    slackID: !!process.env.SLACK_ID
});

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say, logger }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hi <@${event.user}>!! Welcome to Jazz' lounge :cat-heart: Feel free to grab a coffee and chill :coffee:`)
        }   else {
            logger.warn(`Channel mismatch: got ${event.channel}, expected ${process.env.CHANNEL_ID}`);
        }
    })

    app.message(/welcome or welcome back/i, async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Where'd you get that from, <@${message.user}> :eyes:`)
        }
    });

    app.command('/moreinfo', async ({ command, ack, respond}) => {
        await ack()

        await respond(`Well since you asked :yay:
I'm <@${process.env.SLACK_ID}> first Slack bot :] Very bare bones but I get the job done!
Surprised you found this channel :eyes: but thanks for being interested!
P.S. This channel may get transformed in the future for other purposes!`)
    });

    app.message(/q:/i, async ({ message, say }) => {
        if (message.subtype !== undefined || message.thread_ts !== undefined) return;

        await say({
            text: `Hi <@${message.user}>! Thanks for the question :D It'll be responded to once someone is available. Please be patient; thank you :yay:`,
            thread_ts: message.ts
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();