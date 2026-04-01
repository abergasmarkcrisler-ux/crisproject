import Link from "next/link";
export default function Footer() {
  return (
    <footer className="border py-6 mt-12">
      <div className="flex grid grid-cols-3 gap-10 max-w-7xl mx-auto px-4 text-center">
         <ul>
            <li className="font-bold text-2xl">Links</li>
            <li><Link href="https://www.facebook.com">facebook</Link></li>
            <li><Link href="https://www.tiktok.com">tiktok</Link></li>
         </ul>
         <ul>
            <li className="font-bold text-2xl">My Projects</li>
            <li><Link href="/project">System Project</Link></li>
            <li><Link href="/project">Website Design</Link></li>
         </ul>
         <ul>
            <li className="font-bold text-2xl">Contact info</li>
            <li>abergasmarkcrisler@gmail.com</li>
            <li>0926 879 0182</li>
         </ul>
      </div>
    </footer>
  );
}