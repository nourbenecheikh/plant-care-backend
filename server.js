require('dotenv').config();
const express = require('express');
const cors = require('cors');


const diagnosisRoute = require('./routes/diagnosis');
const weatherRoute = require('./routes/weather');
const chatbotRoute = require('./routes/chatbot');

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL, // autorise React sur le port 3002
}));
app.use(express.json());

app.use('/api/diagnosis', diagnosisRoute);
app.use('/api/weather', weatherRoute);
app.use('/api/chatbot', chatbotRoute);




const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`✅ Backend actif sur le port ${PORT}`));
