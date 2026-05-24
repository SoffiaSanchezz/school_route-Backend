const app = require('./app');
const config = require('./app/config');
const connectDB = require('./infrastructure/database/connection');

async function startServer() {
  try {
    // Database connection
    await connectDB();

    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port} in ${config.env} mode`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
}

startServer();
