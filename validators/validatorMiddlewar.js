const {validationResult} =require('express-validator');

const validatorMiddleware = (req,res,next)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.stutus(400).json({
            errors:errors.array()
        });
    };
    next();
}
module.exports= validatorMiddleware;