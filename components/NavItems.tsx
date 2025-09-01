"use client" ;
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

const navitem = [
    {label:"Home" , href:"/" },
    {label:"Companion" , href:"/companions"},
    {label:"My Journey" , href:"my-journey"}
]
function NavItems() {
  const pathname = usePathname() ;
  return (
    <nav className='flex items-center gap-4'>{navitem.map(({label , href}) => (
        <Link key={label} href={href} className={cn(href === pathname && "text-primary font-semibold")}>
            {label}
        </Link>
    ))}
    </nav>
  )
}

export default NavItems ;