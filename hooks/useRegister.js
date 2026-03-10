import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export default function useRegister() {

    const router = useRouter();

    return useMutation({
        mutationFn : async (data) => {
            const response = await fetch("/api/auth/register" , {
                method : 'POST',
                headers : {
                    "Content-Type" : "application/json" 
                },
                body : JSON.stringify(data)
            })
            if(!response.ok){
                throw new Error("Registration failed")
            }
            return response.json();
        },
        onSuccess: () => {
            router.push("/login")
        }
    })
}