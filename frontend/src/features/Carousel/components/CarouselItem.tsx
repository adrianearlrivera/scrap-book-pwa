
import React from "react";
import * as THREE from "three";
interface CarouselItemProps {
    index: number
    texture: THREE.Texture
}

function CarouselItem({index, texture}: CarouselItemProps) {

    return (
        <group>
            <mesh>
                <planeGeometry/>
                <shaderMaterial/>
            </mesh>
        </group>
    )
}

export default CarouselItem