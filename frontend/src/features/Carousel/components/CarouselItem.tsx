
import React, { useMemo } from "react";
import * as THREE from "three";
import { useCarousel } from "../context/CarouselContext";
import { varying } from "three/tsl";
interface CarouselItemProps {
    index: number
    texture: THREE.Texture
}

function CarouselItem({index, texture}: CarouselItemProps) {
    const {settings} = useCarousel()
    const {width,height} = settings

    const shaderArgs = useMemo(()=>{
        const uniforms = {}
        const vertexShader = /* glsl */`
        varying vec2 vUv;
        void main() {
            vUv = uv;
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
        }
        `,
            fragmentShader =  /* glsl */`
            varying vec2 uUv;
            void main() {
                gl_FragColor = vec4(1.0,0.0,0.0,1.0);
            }`
    return {
        uniforms,
        vertexShader,
        fragmentShader
    }
    },[])
    return (
        <group>
            <mesh position={[0,0,-10]}>
                <planeGeometry args={[settings.width,settings.height]}/>
                <shaderMaterial args={[shaderArgs]}/>
            </mesh>
        </group>
    )
}

export default CarouselItem