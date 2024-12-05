import apiClient from "./api-client";


interface signUpProps {
    username: string,
    email: string,
    password: string,
}
interface logInProps {
    username: string,
    password: string,
}
interface verifyEmailProps  {
    otp: string,
}




class UserSerive {
    createUser(user: signUpProps) {
        const controller = new AbortController();
        return apiClient.post('/authentication/register/', user, {signal: controller.signal});
    }
    logInUser(user:logInProps){
        const controller = new AbortController();
        return apiClient.post('/authentication/login/', user, {signal: controller.signal});
    }
    verifyEmail(otp :verifyEmailProps){
        const controller = new AbortController();
        console.log("verifying", otp);
        return apiClient.post('/authentication/verify-email/', otp, {signal: controller.signal});
    }

    UserProfileInfo(userToken:string)
    {

        return apiClient.get('/authentication/users/retrieve/', {
            headers: {
                Authorization: `Bearer ${userToken}`, 
            },
        });  
    }


}


export default new UserSerive();