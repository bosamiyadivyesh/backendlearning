class ApiError extends Error{

    constructor(
        StatusCode,
        Message="Hy Bhai Error Come",
        errors=[],
        Stack=""
    ){
        super(Message)
        this.StatusCode=StatusCode || 400
        this.Message=Message
        this.data=null
        this.success=false
        this.errors=errors
        if(Stack){
            this.Stack=Stack
        }
        else{
            Error.captureStackTrace(this,this.constructor) // avoid if not andersatble
        }
    }
}


export {ApiError}