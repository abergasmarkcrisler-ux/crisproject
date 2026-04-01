import Image from "next/image"
export default function Homepage() {
    return (
        <div className="flex gap-10 p-20 items-center justify-center">
            <Image src="/photo.jpg" alt="Home Image" width={300} height={200} className="rounded-lg" />
            <div className="text-center">
            <h1 className="text-2xl font-bold text-center mt-10">Hello im mark crisler abergas!</h1>
            <p className="text-center mt-4 text-lg">an aspiring web developer with a passion for creating simple, functional, and visually appealing digital experiences. I am continuously improving my skills in design and development, focusing on building projects that are both practical and user-friendly. I enjoy learning new technologies, solving problems, and turning ideas into reality. My goal is to grow as a developer and contribute to meaningful and innovative projects in the future.</p>
            </div>
        </div>
    )
}