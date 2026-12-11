import { serverUrl } from "./serverUrl";
import { commonApi } from "./commonApi";

// api call for upload video

export const uploadVideo = async(reqBody)=>{

    return await commonApi('POST',`${serverUrl}/videos`, reqBody) 
          //Arguments : httpMethod (post), url (${serverUrl}/videos), reqBody
}

// api call for get all videos
export const getAllVideos = async()=>{

    return await commonApi('GET',`${serverUrl}/videos`, "") 
          //Arguments : httpMethod (get), url (${serverUrl}/videos)
}

// api call for delete video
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

// remove video from history
export const removeVideoFromHistory = async (id) => {

    return await commonApi('DELETE', `${serverUrl}/history/${id}`, {})
}

// add category
export const addCategory = async (data)=>{

  return await commonApi('POST',`${serverUrl}/categories`,data)
}

// get all categories
export const getAllCategories = async ()=>{

  return await commonApi('GET',`${serverUrl}/categories`,"")
}

// delete category
export const deleteCategory = async (id) => {

    return await commonApi('DELETE', `${serverUrl}/categories/${id}`, {})
}

// get video details by id
export const getVideoDetailsById = async (id)=>{
  
  return await commonApi('GET', `${serverUrl}/videos/${id}`,'')
}

// update category
export const updateCategory = async (id, data)=>{
  
  return await commonApi('PUT',`${serverUrl}/categories/${id}`,data)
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






