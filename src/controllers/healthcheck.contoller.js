import {ApiResponse} from "../utils/ApiRespones.js"
import {asyncHandler} from "../utils/ApiRespones.js"

const healthcheck = asyncHandler(async (req ,res)=>{
    return res
    .status(200)
    .json(new ApiResponse(200 , "OK", "Health check passed"))

})

export{healthcheck}