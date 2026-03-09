import { useMutation } from "@tanstack/react-query";

export default function useLogin() {

    return useMutation({
        mutationFn : async (data) => {
            const response = await fetch("/api/auth/login" , {
                method : 'POST',
                headers : {
                    "Content-Type" : "application/json" 
                },
                body : JSON.stringify(data)
            })
            if(!response.ok){
                throw new Error("Login failed")
            }
            return response.json();
        }
    })
}