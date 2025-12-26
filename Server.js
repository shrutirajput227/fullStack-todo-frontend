const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const routes = require('./Routes/ToDoRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());
app.use(cors());

mongoose.set('bufferCommands', false);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB...');

    app.get('/', (req, res) => {
      res.send('API running');
    });

    app.use('/', routes);

    app.listen(PORT, '0.0.0.0', () =>
      console.log(`Listening on :${PORT}`)
    );
  })
  .catch((err) => console.log('Mongo error:', err));
