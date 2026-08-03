import React from 'react'

export default function Layout({children, className}) {
  return (
    <div className={`${className} bg-black/80 px-5 min-h-screen max-w-[100vw]`}>
        {children}
    </div>
  )
}
