
const express = require('express');
const dotenv = require('dotenv');
dotenv.config({ path: require('path').resolve(__dirname, '../../.env') }); //Esto en caso de local, ya con docker no es necesario
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const hpp = require('hpp');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
const landpage = require('./routes/public.routes')
const login = require('./routes/auth.routes');
const companiesRoutes = require('./routes/companies.routes');
const usersRoutes = require('./routes/users.routes');
const productRoutes = require('./routes/product.routes');
const mediaRoutes = require('./routes/media.route');
const quotesRoutes = require('./routes/quotes.routes');


const app = express()

const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' });
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', { stream: accessLogStream }));
}
app.use(helmet({
  crossOriginResourcePolicy: false
}))

app.use(express.json())
app.use(hpp())
app.use(cookieParser())
app.use(cors({
  origin: process.env.FRONTEND_URL ,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials : true
}));

app.use('/api/auth', login);
app.use('/api/companies', companiesRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/productos', productRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/cotizaciones', quotesRoutes);
app.use('/', landpage);


module.exports = app 