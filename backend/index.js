const app=require('express')();
const bodyParser=require('body-parser');
const cors=require('cors');
const { default: mongoose } = require('mongoose');
const PORT=process.env.PORT||5000;
app.use(bodyParser.json());
app.use(cors());
mongoose.connect('mongodb+srv://dudugebre_db_user:9y2lWhMf7IE10Ul5@backend.pk3knhl.mongodb.net/?appName=backend', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));
const interRoute=require('./ROUTE/inter');
app.use('/api',interRoute);
app.listen(PORT,()=>{console.log(`Server is running on port ${PORT}`);});