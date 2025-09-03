import Image from 'next/image';
import React from 'react'
import { Button } from './ui/button';
import Link from 'next/link';

interface CompanioCardProps {
    id: number ;
    name: string ;
    topic: string ;
    duration: number ; 
    subject: string ;
    color: string ;
}
function CompanionCard({id , name , topic , duration , subject , color}: CompanioCardProps) {
  return (
    <article className='companion-card' style={{backgroundColor:color}}>
        <div className='flex items-center justify-between'>
            <div className='subject-badge'>{subject}</div>
            <button className='companion-bookmark'>
                <Image src="/icons/bookmark.svg" alt='bookmark' height={15} width={12.5} />
            </button>
        </div>
        <h2 className='text-2xl font-bold'>{name}</h2>
        <p className='text-sm'>{topic}</p>
        <div className='flex items-center gap-2'>
            <Image alt='duration' src="/icons/clock.svg" width={13.5} height={13.5} />
            <p className='text-sm'>{duration} minutes</p>
        </div>
        <Link href={`/companions/${id}`} className='w-full'>
          <Button className='btn-primary w-full justify-center'>Launch Lesson</Button>
        </Link>
    </article>
  )
}

export default CompanionCard ;
