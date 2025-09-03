import CompanionCard from '@/components/CompanionCard'
import CompanionsList from '@/components/CompanionsList'
import Cta from '@/components/Cta'
import { recentSessions } from '@/constants'
import React from 'react'

const Page = () => {
  return (
    <main>
      <h1 className='text-2xl underline'>Popular Companion</h1>
      <section className='home-section'>
        <CompanionCard 
          id={123}
          name='The Growth Expert'
          topic='Scaling Your Business Successfully'
          duration={45}
          subject='Science'
          color='#ffda6e' />
          <CompanionCard 
          id={123}
          name='The Growth Expert'
          topic='Scaling Your Business Successfully'
          duration={45}
          subject='Science'
          color='#e5d0ff' />
          <CompanionCard 
          id={123}
          name='The Growth Expert'
          topic='Scaling Your Business Successfully'
          duration={45}
          subject='Science'
          color='#BDE7FF' />
      </section>
      <section className='home-section'>
        <CompanionsList
          title="recently complited sessions" 
          companions={recentSessions}
          classNames="w-2/3 max-lg:w-full"/>
        <Cta />
      </section>
    </main>
  )
}

export default Page ;