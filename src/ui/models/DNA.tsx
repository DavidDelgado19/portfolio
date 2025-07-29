import * as THREE from "three"
import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation?: [number, number, number];
    ref?: React.Ref<any>;
}

export default function DNA(props: Props) {
    const { scene, materials } = useGLTF('./models/DNA.glb');
    
    (materials.mat2 as THREE.MeshStandardMaterial).color.set('#8b5cf6'); // espiral
    (materials.mat12 as THREE.MeshStandardMaterial).color.set('#a5b7fa');
    (materials.mat9 as THREE.MeshStandardMaterial).color.set('#3b82f6');
    (materials.mat8 as THREE.MeshStandardMaterial).color.set('#93c5fd');
    (materials.mat4 as THREE.MeshStandardMaterial).color.set('#f9a8d4');
    (materials.mat3 as THREE.MeshStandardMaterial).color.set('#f1f1f5');

    Object.keys(materials).forEach(mat => {
        if (materials[mat] instanceof THREE.MeshStandardMaterial) {
            (materials[mat] as THREE.MeshStandardMaterial).metalness = 0.2;
            (materials[mat] as THREE.MeshStandardMaterial).roughness = 0.1;
            (materials[mat] as THREE.MeshStandardMaterial).emissive = new THREE.Color('#6366f1');
            (materials[mat] as THREE.MeshStandardMaterial).emissiveIntensity = 0.1;
        }
    })

    return <primitive object={scene} {...props} />
}