import { useGLTF } from "@react-three/drei"
import * as THREE from "three"

type Props = {
    position: [number, number, number];
    scale: number;
}

export default function Desk(props: Props) {
    const { scene, materials } = useGLTF('./models/Adjustable_Desk.glb');

    (materials.BlackCoatSteel as THREE.MeshStandardMaterial).color.set('#c4c4c4');
    (materials.BlackWood as THREE.MeshStandardMaterial).color.set('#766357');

    return <primitive object={scene} {...props} />
}