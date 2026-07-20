'use client'

import { useState } from "react"

const Banners=[
   {id:0,title:'Next-Gen Audio Redefined',desc:'Studio-quality sound. 40hr battery. Zero compromise.',ButtonText:'shop Electronics',image:'/Electronics.jpg'},
   {id:1,title:'The New Essentials Edit',desc:'Precision-engineered for modern living.',ButtonText:'Explore Fashions',image:'/Fashion.jpg'},
]

export default function useBannerCard(){
    
    const [currentIndex,setCurrnentIndex]=useState<number>(1);
    const [transition,setTransition]=useState(true);
    const [isAnimating,setIsAnimating]=useState(false)
    function next(){
           if(isAnimating)return;
              setIsAnimating(true)
             if(!(currentIndex===Banners.length+1)){
                setCurrnentIndex((prev)=>prev+1)
             }
                
             
            }
    function prev(){
           if(isAnimating)return;
              setIsAnimating(true)
             if(!(currentIndex===0)){
                setCurrnentIndex((prev)=>prev-1)  
             }
                        
            }

    function handleTransitionEnd(){
        setIsAnimating(false);
        if(currentIndex===Banners.length+1){
            setTransition(false);
            setCurrnentIndex(1);
            requestAnimationFrame(()=>{
              requestAnimationFrame(()=>{
                setTransition(true)
            })
            })
        }

                if(currentIndex===0){
            setTransition(false);
            setCurrnentIndex(Banners.length);
           requestAnimationFrame(()=>{
               requestAnimationFrame(()=>{
                setTransition(true)
            })
            })
        }
    }
    return[prev,next,currentIndex,transition,handleTransitionEnd] as const
}