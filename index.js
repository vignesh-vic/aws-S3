const  express = require('express');
const { connectDB } = require('./connection.js');
const PORT = process.env.PORT || 5000;
const createFileRoute = require('./routes/index.js');

const app = express();


app.use(express.json());

// app.get("/books", getAllBooks);
// app.get("/book/:id", getOneBooks);

// app.delete("/book/:id", deleteBook);

app.use('/api', createFileRoute);

app.get('/', (req, res) => {
  res.send('API is running...');
});


async function startServer() {
  try {
    await connectDB(); 
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} after successful DB connection`);
    });
  } catch (error) {
    console.error('Failed to connect to the database, server not started:', error);
    process.exit(1); 
  }
}

startServer()