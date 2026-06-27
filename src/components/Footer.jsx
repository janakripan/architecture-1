import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-[#FDFBF7] text-[#3A2E24] pt-24 pb-8 flex flex-col relative z-10">
      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-12">
        {/* Y Logo */}
        <div className="text-[5rem] md:text-[8rem] font-bold leading-none mb-16 md:mb-24 tracking-tighter">
          Y
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-x-8 mb-16 md:mb-24">
          
          {/* Contact Info */}
          <div className="md:col-span-6 flex flex-col gap-6 text-sm tracking-widest font-medium opacity-80 uppercase">
            <p>EMAIL / INFO@MYSITE.COM</p>
            <p>TEL / 123-456-7890</p>
            <p className="max-w-[350px] leading-relaxed">
              ADDRESS / 500 TERRY FRANCINE ST,<br/>SAN FRANCISCO, CA 94158
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-6 md:col-start-8 flex flex-col gap-5 text-sm tracking-widest font-medium uppercase">
            <Link href="/" className="hover:opacity-70 transition-opacity underline underline-offset-4 decoration-1 w-fit">HOME</Link>
            <Link href="/projects" className="hover:opacity-70 transition-opacity underline underline-offset-4 decoration-1 w-fit">PROJECTS</Link>
            <Link href="/about" className="hover:opacity-70 transition-opacity underline underline-offset-4 decoration-1 w-fit">ABOUT</Link>
            <Link href="/contact" className="hover:opacity-70 transition-opacity underline underline-offset-4 decoration-1 w-fit">CONTACT</Link>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-[#3A2E24] opacity-20 mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-xs font-medium opacity-80 gap-4 md:gap-0">
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="hover:opacity-70 transition-opacity">Privacy Policy</Link>
            <Link href="/accessibility" className="hover:opacity-70 transition-opacity">Accessibility Statement</Link>
          </div>
          <div>
            © 2035 by Yaal Harto Obscura. Powered and secured by <a href="#" className="underline underline-offset-2">Wix</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
