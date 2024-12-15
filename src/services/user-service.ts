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


interface resetConfirmEmail {
    email: string,
}
interface resetPassword {
    password: string,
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

    resetConfirmPassword(email:resetConfirmEmail){
        const controller = new AbortController();
        return apiClient.post('authentication/password-reset/', email, {signal: controller.signal});
    }
    resetPassword(password:resetPassword, param1:string | undefined, param2:string | undefined){
        const controller = new AbortController();
        const posturl = `authentication/password-reset-confirm/${param1}/${param2}`;
        return apiClient.post(posturl, password, {signal: controller.signal});
    }
    


    fetchAllGroups(userToken:string) {
        return apiClient.get('scheduling/all-groups/', {headers:{
            Authorization: `Bearer ${userToken}` ,
        },});
      }

    fetchAllSuggestionsGroups(userToken:string) {
        return apiClient.get('/scheduling/suggestions/', {
            headers:{
                Authorization: `Bearer ${userToken}` ,
            },
        });
    }

    fetchMyGroups(userToken: string) {
        return apiClient.get('/scheduling/', {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        });
      }
    
}


export default new UserSerive();