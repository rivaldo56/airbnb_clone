'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";


const Logo = () => {
    return(
        <Image 
            alt="Logo"
            className="block cursor-pointer"
            height="75"
            width= "75"
            src="/images/logo.webp"
            priority
        />
    )
}

export default Logo;