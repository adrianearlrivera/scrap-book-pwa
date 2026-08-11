import React, { useRef } from "react";
import { images } from "../../utils/settings.ts";
import { useTexture } from "@react-three/drei";
import CarouselItem from "./components/CarouselItem.tsx";
import { useFrame ,useThree} from "@react-three/fiber";
import * as Three from "three";
import gsap from "gsap";
import { CarouselProvider, useCarousel } from "./context/CarouselContext.tsx";

function Carousel() {
    const rootGroupRef = useRef<Three.Group| null>(null)
    const progressRef = useRef(0)
    const prevProgresssRef = useRef(0)
    const scrollSpeedRef = useRef(0)
    const textures = images.map(img=>useTexture(img))
    const {viewport} = useThree()
    const items = rootGroupRef.current?.children||[]
    const totalItems= items?.length ||0

    const {settings,activeIndex}=useCarousel()
    const handleWheel = (e: WheelEvent)=>{
        if (activeIndex != null) return
        const delta = e.deltaY * 0.15
        let newProgress = progressRef.current + delta

        //Snap progress to the nearest item and clamp it so progress is between 0 and 100
        newProgress = Math.round(newProgress)
        newProgress = Math.max(0, Math.min(100, newProgress))
        progressRef.current = newProgress
    }

    useFrame(() => {
        const rawProgress = progressRef.current
        const scrollSpeed = rawProgress - prevProgresssRef.current
        prevProgresssRef.current=rawProgress
        scrollSpeedRef.current=scrollSpeed
        // Clamp Progress to be between 1 and 100
        const progress = Math.max(0, Math.min(100,rawProgress))
        // Calculate the centerIndex and distances
        const fraction = (progress/100) * totalItems
        const centerIndex= Math.round(fraction)
        items?.forEach((item,index)=>{
            const distance = index - centerIndex
            const y= distance*(settings.height + settings.itemGap)
            const z= -Math.abs(distance) * 0.5
            const scale = -distance ===0?2 : 1.7
            item.visible=Math.abs(distance) <=2
            if (activeIndex !=null){
                item.visible=activeIndex===index
            }
            gsap.to(item.position,{
                x:0,
                y,
                z,
                duration:2,
                ease: "power3.out"
            })
        })
    })
    return(
        <group>
            <mesh onWheel={handleWheel} position={[0,0,-0.01]}>
                <planeGeometry args={[viewport.width,viewport.height]}/>
                <meshBasicMaterial transparent opacity={0}/>
            </mesh>
            <group ref={rootGroupRef}>
                {textures.map((texture,index)=>(
                    <CarouselItem key={index} index={index} texture={texture}/>
                ))}
            </group>
        </group>
    )
}

export const WrappedCarousel = () => {
    return <CarouselProvider>
        <Carousel/>
    </CarouselProvider>
}