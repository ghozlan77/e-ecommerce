const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const userRouter =require('./routes/userRoutes');
const productRouter =require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const globalError =require('./controllers/errorController');
const AppError = require('./utils/AppError');

const app = express();

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(cors());


//api
app.use('/api/v1/users',userRouter);
app.use('/api/v1/products',productRouter);
app.use('/api/v1/carts', cartRoutes);


app.use((req,res,next)=>{
  next(new AppError(`can't find this route:${req.originalUrl}`,404));
})
app.use(globalError);

module.exports = app;


