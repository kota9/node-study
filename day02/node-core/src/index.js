import 'dotenv/config';

import { greet, APP_VERSION } from './utils/greeting.js';

const appName = process.env.APP_NAME || 'DefaultApp';

const port = process.env.PORT || 3000;

const nodeEnv = process.env.NODE_ENV || 'development';

console.log(greet('Node.js'));

console.log(`App Name: ${appName}`);
console.log(`Port: ${port}`);
console.log(`Node Environment: ${nodeEnv}`);
console.log(`App Version: ${APP_VERSION}`);
