import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div>
        <h1 className="text-2xl font-bold">Welcome to the socialConnect</h1>
        <div className="text-center py-4">
          <button className="bg-blue-400 p-2 rounded-2xl w-40 text-white cursor-pointer"><Link href="./login">Login</Link></button>
        </div>
      </div>
    </div>
  );
}
