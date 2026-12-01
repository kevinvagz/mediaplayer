
import axios from "axios"

                    // Common for GET, POST, PUT, DELETE API calls                
export const commonApi = async (httpMethod, url, reqBody) => {
                  // parameters : httpMethod, url, reqBody
                  // Accept Arguments ('POST',`${serverUrl}/videos`, reqBody)  from the allApi.js file and makes an API call using axios
    
                  let reqConfig = {
        method: httpMethod,
        url: url,
        data: reqBody,
        headers: {
            "Content-Type": "application/json"
        }
    }
    return await axios(reqConfig).then((result) => {
        return result;
    }).catch((err) => {
        return err;
    })
}

// Data Flow 
//   (request) cycle 1 : Add.jsx --->  allApi.js ---> commonApi.js ---> db.js
//  (response) cycle 2 : Add.jsx <---  allApi.js <--- commonApi.js <--- db.js




