const progressBarInstall = `npm install @bprogress/core`

const progressBar = `"use client"
import React from 'react'
import { ProgressProvider } from '@bprogress/next/app';

export default function LoaderProvider({children}) {
  return (
    <ProgressProvider  height="4px" color="#262626" options={{ showSpinner: false }} shallowRouting >
        {children}
    </ProgressProvider>
  )
}
`

const datas = [
  {isTitle : false , idTag : "" , title : "Installation" , code : progressBarInstall},
  {isTitle : false , idTag : "" , title : "Development" , code : progressBar},
]

export const progressBarCodes = datas.map(props => {
  return {id : crypto.randomUUID() , ...props}
})