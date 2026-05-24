const connectDB = async () => {
  try {
    console.log('⚠️ DATABASE MOCKED: Running without MongoDB connection.');
    console.log('Operational mode: In-memory/Development');
    return true;
  } catch (error) {
    console.error('Error in mock DB connection:', error.message);
  }
};

module.exports = connectDB;
