const { stack } = require("../app");

const globalError=(err,req,res,next)=>{
    err.statusCode=err.statusCode||500;
    err.status=err.status||'error';
    if(process.env.NODE_ENV=='development'){
        sendErrorDev(err,res);
    }else{
        sendErrorPro(err,res);
    }
}
const sendErrorDev=(err,res)=>{
    return res.status(err.statusCode).json({
        status:err.status,
        errer:err,
        message:err.message,
        stack:err.stack
    });
}
const sendErrorPro=(err,res)=>{
    return res.status(err.statusCode).json({
        status:err.status,
        message:err.message
    });
}
module.exports=globalError;