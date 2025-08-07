import axios from "axios";

const apiOld = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
})

export const fetchDataOld = () => {
    return apiOld.get("/posts")
}