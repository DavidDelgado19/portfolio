import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function Mug(props: Props) {
    const { scene } = useGLTF('./models/Mug.glb');
    return <primitive object={scene} {...props} />
}