const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const routes = require('./Routes/ToDoRoutes');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// optional but helpful
mongoose.set('bufferCommands', false);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB...');

    app.use(routes);

    app.get('/', (req, res) => {
      res.send('API running');
    });

    app.listen(PORT, () =>
      console.log(`Listening on :${PORT}`)
    );
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err);
  });
