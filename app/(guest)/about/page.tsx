import Image from "next/image"
import Link from "next/link"
export default function About() {
    return (
        <div className=" p-5">
            <h1 className="text-4xl text-center font-bold">About</h1>
            <div className="flex gap-10 p-5 justify-center">
            <div className=" gap-10 p-20 justify-center">
            <h1 className="text-4xl font-bold mt-10">About Me</h1>
            <p className="mt-4 mb-5 text-lg">I am Mark Crisler Abergas, an aspiring web developer with a passion for creating simple, functional, and visually appealing digital experiences. I am continuously improving my skills in design and development, focusing on building projects that are both practical and user-friendly. I enjoy learning new technologies, solving problems, and turning ideas into reality. My goal is to grow as a developer and contribute to meaningful and innovative projects in the future.</p>
            <Link href="/contact">
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4">
                Contact Me
              </button>
            </Link>
            </div>
            <Image src="/photo.jpg" alt="About Image" width={300} height={200} className="rounded-lg" />
          </div>
        </div>
    )
}