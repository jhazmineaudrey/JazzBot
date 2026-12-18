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
            await say(`Hi there <@${event.user}>!`)
        }   else {
            logger.warn(`Channel mismatch: got ${event.channel}, expected ${process.env.CHANNEL_ID}`);
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();