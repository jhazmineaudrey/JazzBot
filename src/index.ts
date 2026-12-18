import { App } from "@slack/bolt"
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say, logger }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hi <@${event.user}>!! Welcome to the Chromalescence Labs Channel :cat-heart: Feel free to chill here :coffee:`)
        }   else {
            logger.warn(`Channel mismatch: got ${event.channel}, expected ${process.env.CHANNEL_ID}`);
        }
    })

    app.message(/so i have materials btw/i, async ({ message, say }) => {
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
Surprised you found this channel :eyes: but thanks for being interested in our little group!
P.S. This channel may get transformed in the future for other purposes! Especially if we become more active with projects :yay-cat:`)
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