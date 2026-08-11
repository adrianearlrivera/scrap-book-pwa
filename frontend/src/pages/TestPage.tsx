import { Canvas } from "@react-three/fiber";
import {WrappedCarousel} from '../features/Carousel/Carousel.tsx'
export default function TestPage(){
    return (
        <div className="w-screen h-screen">
            <Canvas>
                <WrappedCarousel/>
            </Canvas>
        </div>
    )
}