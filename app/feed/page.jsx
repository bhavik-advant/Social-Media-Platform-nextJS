import { getCurrentUser } from "../../lib/getCurrentUser"
import { redirect } from "next/navigation";

export default async function FeedPage(){
    const user = await getCurrentUser();
    if(!user){
        redirect("/login");
    }
    // console.log(user);
    
    return (
        <div>Welcome {user.username}</div>
    )
}