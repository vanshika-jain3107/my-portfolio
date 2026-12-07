import { ArrowBigDown, ArrowDown } from 'lucide-react'
import React from 'react'


const HeroSection = () => {
  return (
    <section id='hero' className='relative min-h-screen flex flex-col items-center justify-center px-4'>
        <div className='container max-w-4xl mx-auto text-center z-10 '>
            <div className='space-y-6'>
                <h1 className='text-4xl md:text-6xl font-bold tracking-tight'>
                    <span className='opacity-0 animate-fade-in-delay-1'>Hello, I&apos;m </span>
                    <span className='text-primary opacity-0 animate-fade-in-delay-2'>Vanshika</span>
                    <span className='text-gradient ml-2 opacity-0 animate-fade-in-delay-3'>Jain</span>
                </h1>
                <p className='text-lg md:text-xl text-foreground/85 max-w-2xl mx-auto opacity-0 animate-fade-in-delay-4'>Full-Stack &amp; Shopify Developer building fast, scalable web applications with React, Next.js, Node.js, and FastAPI.</p>
                <div className='pt-4 opacity-0 animate-fade-in-delay-4 '>
                    <a href="#projects" className='cosmic-button'>
                        View My Work
                    </a>
                </div>
            </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce ">
            <span> <a href="#about" aria-label="Scroll to About section"><ArrowDown className='text-primary '/></a> </span>
        
        </div>
    </section>
  )
}

export default HeroSection