class ApiError extends Error { // Error is base class in JS
    constructor(statusCode, // constructor is called when new object is created
        message="Something went wrong", 
        errors = [],
         stack= ""
        ){
        super(message); // call parent class constructor
        this.statusCode = statusCode // this is used to set all different properties of the object
        this.data = null
        this.message = message
        this.success = false;
        this.errors = errors

        if(stack){  // stack trace for debugging
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor); // trace of where the error occurred
        }
    }
}
export {ApiError} 