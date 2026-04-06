import BASEURL from "./baseUrl";
import commonAPI from "./commonAPI";




// addResumeAPI
export const addResumeAPI=(resume)=>{

   return commonAPI("POST",`${BASEURL}/resume`,resume)

}

// getsingleresume
export const getResumeAPI=(resumeid)=>{
   return commonAPI("GET",`${BASEURL}/resume/${resumeid}`,{})

}


// EDITRESUMEAPI

export const editResumeAPI=(resumeid,resume)=>{
   return commonAPI("PUT",`${BASEURL}/resume/${resumeid}`,resume)

}
// ADDHISTORYAPI
export const addHistoryAPI=(resume)=>{
   return commonAPI("POST",`${BASEURL}/history`,resume)

}
// GETHISTORYAPI
export const getHistoryAPI=()=>{
   return commonAPI("GET",`${BASEURL}/history`,{})
}
// DELETEHISTORYAPI

export const deleteHistoryAPI=(resumeId)=>{
   return commonAPI("DELETE",`${BASEURL}/history/${resumeId}`,{})
}
