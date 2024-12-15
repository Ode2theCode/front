import axios, { AxiosError } from "axios";

export default axios.create({
    baseURL: 'http://185.252.86.8:8000/'
})

export { AxiosError } ;
