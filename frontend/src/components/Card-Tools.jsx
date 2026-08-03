import {React, useState} from 'react'
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"


export default function CardTools({
    Icon,
    title,
    description
}) {
  const descWords = `${description.slice(0 ,50)}...`
  console.log(descWords)
  
  const [cardClickState, setCardClickState] = useState(false)
  return (
    <Card 
      className="mx-auto max-w-sm pt-0 p-2! min-w-[90%] lg:h-[22rem] xl:h-[25rem] hover:ease-in-out transition-all 
        delay-100"
      onMouseEnter={()=> setCardClickState(true)}
      onMouseLeave={()=> setCardClickState(false)}
      >
      <div className='flex justify-center items-center z-20 aspect-video w-full object-cover grayscale'>
        <Icon size={100}/>
      </div>

      <CardHeader>
        <div className='flex justify-between items-center h-16 gap-3'>
          <CardTitle>{title}</CardTitle>
          <CardAction>
            <Badge className='p-2! bg-blue-500 text-white'>Featured</Badge>
          </CardAction>

        </div>
        <div className="col-span-2! relative h-20 ">
          <CardDescription
            className={`absolute inset-0 transition-opacity duration-300 ${
              cardClickState ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            {descWords}
          </CardDescription>

          <CardDescription
            className={`absolute inset-0 transition-opacity overflow-y-auto scrollbar-thin scrollbar-thumb-accent overflow-x-hidden duration-300 ${
              cardClickState ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardFooter>
        <Button asChild className="w-full">
          <Link to="/analyze" className='w-full h-full'>Go</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
