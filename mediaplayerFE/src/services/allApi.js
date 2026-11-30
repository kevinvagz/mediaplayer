import { serverurl } from "./serverUrl";
import { commonApi } from "./commonApi";

// api call for upload video

export const uploadVideo = async(reqBody)=>{
    return await commonApi('POST',`${serverurl}/videos`, reqBody)
    
}

// reqBody
// {
//     caption:'heeriye',
//     thumbnailUrl:"nmbmnbm",
//     embededLink:'http://vnbnmnv'
// }
// url
//http://localhost:4000/videos
