import app from './app.js';
import { connectDB } from './config/db.js';
import { port, nodeEnv } from './config/env.js';

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running in ${nodeEnv} mode on http://localhost:${port}`);
  });
});
