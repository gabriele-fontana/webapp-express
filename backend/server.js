const express = require('express');
require('dotenv').config();
const cors = require('cors');
const moviesRouter = require('./routers/moviesRouter');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const port = process.env.PORT || 3000;


app.use(cors())
app.use(express.json());


// Rotte
app.use('/api/movies', moviesRouter);
app.use('/img', express.static('public/img'))
// Gestione Errori
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server in ascolto sulla porta ${port}`);
});
