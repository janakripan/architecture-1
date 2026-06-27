"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="w-full flex flex-col items-center pt-8 md:pt-12 px-4 md:px-12 max-w-[1600px] mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-[11vw] sm:text-[9vw] leading-none tracking-tighter text-center font-normal uppercase text-foreground mb-4 md:mb-6 whitespace-nowrap"
      >
        Yaal Harto Obscura
      </motion.h1>
      
      <nav className="flex items-center gap-6 md:gap-8 mb-8 text-sm md:text-base">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href}
            className={`relative transition-colors hover:opacity-70 ${
              pathname === link.href ? '' : ''
            }`}
          >
            {link.name}
            {pathname === link.href && (
              <motion.div 
                layoutId="underline"
                className="absolute left-0 top-full mt-[2px] w-full h-[1px] bg-foreground"
              />
            )}
          </Link>
        ))}
      </nav>

    </header>
  );
}
