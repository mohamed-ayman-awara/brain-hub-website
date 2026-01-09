import axios from "axios";

// let token = localStorage.getItem('token')

// let apiUrl = "http://localhost:5000/"
let apiUrl = "http://brainhub.com/api"

export const Api = axios.create({
    baseURL  : apiUrl , 
    headers : {
        "Content-Type" : "application/json",
        // "Authorization" : `${token}`
    },
    withCredentials : true
})


// export const domain = "http://localhost:5000"
export const domain = "http://brainhub.com/api"