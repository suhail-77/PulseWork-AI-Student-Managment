  const errorHandler = (err,req,res,next) => {
    console.log(err.message)
    const statusCode=err.statusCode||500;

    res.status(500).json({message:err.message||"internal server error",success:false})
  }

  export default errorHandler