import 'dotenv/config';

const appName = process.env.APP_NAME || 'DefaultApp';

const port = Number(process.env.PORT || 3000);

const nodeEnv = process.env.NODE_ENV || 'development';

console.log('App Name:', appName);

console.log('Port:', port);

console.log('Environment:', nodeEnv);