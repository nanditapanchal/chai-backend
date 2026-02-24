const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }
}


export { asyncHandler }

 // async error handler used to wrap async functions like in db/index.js





// const asyncHandler = (fn) => async (req, res, next)=> { // higher order function
// try{
// await fn(req, res, next); // wait for the function to complete
// }catch(error){
//     res.status(error.code || 500).json({
//         success: false, // default 500 
//         message: error.message
//     });
// }
// }