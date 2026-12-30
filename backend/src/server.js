const app = require('./app');
const migrate = require('./scripts/migrate');
const seed = require('./scripts/seed');
const createAdmin = require('./scripts/create-admin');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log('Initializing R R Traders Backend Server...');
    await migrate();
    await seed();
    await createAdmin();

    app.listen(PORT, () => {
      console.log(`====================================================`);
      console.log(`🚀 R R Traders API running on http://localhost:${PORT}`);
      console.log(`====================================================`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
