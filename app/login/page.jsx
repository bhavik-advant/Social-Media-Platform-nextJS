"use client"
import { redirect } from "next/dist/server/api-utils";
import useLogin from "../../hooks/useLogin"
import logoImg from "../../public/images/logo.png"
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {

    const loginMutation = useLogin();

    function handleSubmit(event) {
        event.preventDefault();

        const fd = new FormData(event.target);

        const email = fd.get("email")
        const password = fd.get("password")

        loginMutation.mutate({
            email,
            password
        })
        // redirect("/login")

    }
    return (
        <div className="p-40 ">
            <div className="flex justify-center items-center  rounded-2xl p-8 shadow-2xl shadow-gray-600">
                <div>
                    <Image src={logoImg} alt="SocialConnect logo" height={600} width={500}/>
                </div>
                <div className="flex-col gap-6 py-4 px-30 justify-center">
                    <div className="pb-8">
                    <h1 className="text-4xl text-center font-semibold">Sign in to SocialConnect</h1>
                    <h3 className="text-center text-gray-400">Welcome back! Please enter your details.</h3>
                    </div>
                    <form onSubmit={handleSubmit} className="flex-col ">
                        <div className="py-4">
                            <input className="p-4 bg-[#f8fafc] rounded-full w-full" type="email" name="email" placeholder="Enter Email" />
                        </div>
                        <div className="pb-4">
                            <input className="p-4 bg-[#f8fafc] rounded-full w-full" type="password" name="password" placeholder="Enter Password" />
                        </div>
                        <button className="bg-[#3b82f6] w-full rounded-full p-4 font-semibold text-white cursor-pointer">Sign in</button>
                        <div className="text-center p-4 text-gray-400">
                            <span>or login with</span>
                        </div>
                    </form>
                        <div>
                            <button className="bg-[#f8fafc] w-full rounded-full p-4 text-black cursor-pointer">Sign in with Google</button>
                        </div>
                        <div className="text-gray-600 text-center pt-4">Do not have an account <span className="text-blue-400"><Link href="/register">Click here</Link></span></div>
                </div>
            </div>
        </div>
    )
}