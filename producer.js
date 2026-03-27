const {Queue} = require('bullmq');

const notificationQueue = new Queue("email-queue",
    {
        connection:{
            host:'127.0.0.1',
            port:'6379'
        }
    }
);

async function init() {
    const res = await notificationQueue.add("email to piyush",{
        email: "dakshtitarmare.dev",
        subject:"Welcome to community",
        body:"Hey daksh, Welcome to this community !!",
    });
    console.log("Job added to queue", res.id);
    await notificationQueue.close();
}
init();