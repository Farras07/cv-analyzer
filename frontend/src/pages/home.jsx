import React from 'react'
import Layout from '@/Layout'
import Typography from '@/components/Typography'
import { CircleUserRound } from 'lucide-react';
import { Calendar } from 'lucide-react';
import CardTools from '@/components/Card-Tools';

import { FileChartPie, Search } from 'lucide-react';

export default function home() {
  const time = new Date()
  const day = time.getDay()
  const date= time.getDate()
  const month = time.getMonth()
  const year = time.getFullYear()
  const currentDate = `${date}-${month}-${year}`
  return (
    <Layout className={'grid grid-cols-4 grid-rows-4 gap-4'}>
      <section className='col-span-4 row-span-1 place-content-center place-items-center'>
        <div className='w-[90%] lg:w-[80%] h-fit py-10! lg:bg-black/20 lg:border-gray-1 rounded-4xl lg:shadow-xl lg:inset-ring-2 lg:inset-ring-blue-500 lg:shadow-blue-500/50 grid grid-rows-3 lg:grid-rows-none  lg:grid-cols-3 lg:place-items-center gap-2'>
          <div className='flex flex-col justify-center items-center'>
            <Typography variant='h6' color='white' font='jkt' weight='bold'>Dashboard</Typography>
            <Typography variant='p' color='white' font='toko' className='lg:hidden'>Discover your awesome tool</Typography>
          </div>
          <div className='flex gap-5 items-center'>
            <div className='bg-black w-10 h-10 flex justify-center items-center rounded-[8px]'>
              <Calendar color='white' size={30}/>
            </div>
            <Typography variant='p' color='white' font='jkt'>{currentDate}</Typography>

          </div>
          <div className='flex gap-5 items-center'>
            <div className='bg-black w-10 h-10 flex justify-center items-center rounded-[8px]'>
              <CircleUserRound color='white' size={30}/>
            </div>
            <Typography variant='h6' color='white' font='jkt' className={'text-[20px]'}>Farras Hafish Zidane</Typography>
          </div>


        </div>

      </section>
      <section className='col-span-4 row-span-2 place-items-center'>
        <div className='col-span-1 flex flex-col gap-8 min-w-[90%]'>
          <Typography variant='h6' color='white' className='px-3!' weight='semibold'>Tools</Typography>
          <div className='min-w-[80%] place-items-center grid grid-cols gap-5 lg:grid-cols-4'>

            {/* Analyze & Match CV to Job Tools */}
            
            <CardTools 
              Icon={FileChartPie} 
              title="Analyze & Match CV to Job" 
              description='Analyze and Match your cv to the job you want to apply. It provides match scores and advise for improvement'/>

            {/* <CardTools 
              Icon={Search} 
              title="Search Job" 
              description='Lorem, ipsum dolor sit amet consectetur adipisicing elit.'/> */}

          </div>
        </div>
        
      </section> 
      {/* <section className='bg-amber-700 col-span-4 row-span-1'> 

      </section> */}

    </Layout>
  )
}
