import { serverUrl } from "./serverUrl";
import { commonApi } from "./commonApi";

// api call for upload video

export const uploadVideo = async(reqBody)=>{

    return await commonApi('POST',`${serverUrl}/videos`, reqBody) 
          //Arguments : httpMethod (post), url (${serverUrl}/videos), reqBody
}

export const getAllVideos = async()=>{

    return await commonApi('GET',`${serverUrl}/videos`, "") 
          //Arguments : httpMethod (get), url (${serverUrl}/videos)
}

export const deleteVideo = async(id)=>{

    return await commonApi('DELETE',`${serverUrl}/videos/${id}`, {}) 
          //Arguments : httpMethod (delete), url (${serverUrl}/videos/${id})
}

// add to history
export const addToHistory = async (data) => {

     return await commonApi('POST', `${serverUrl}/history`, data)
}

// get history
export const getHistory = async ()=>{
    
  return await commonApi('GET', `${serverUrl}/history`,"")
}

export const removeVideoFromHistory = async (id) => {

    return await commonApi('DELETE', `${serverUrl}/history/${id}`, {})
}

// Each Fn here accepts user Input as incoming Argument & slap 
// Request method along with target db address & Pass on to commmonApi as argument

// commonApi.jsx - slaps labels on incoming Arguments & pass to axios Api call in commonApi.js file and returns the response to the uploadVideo function in allApi.js file and then returns the response to the Add.jsx file.
//   let reqConfig = {
//       method:'POST' ,
//       url: `${serverUrl}/videos`,
//       data: reqBody,
//       headers: {
//           "Content-Type": "application/json"
//           }

// reqBody  -
// {
//     caption:'heeriye',
//     thumbnailUrl:"nmbmnbm",
//     embededLink:'http://vnbnmnv'
// }

// url -
//http://localhost:4000/videos






