import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function Chair(props: Props) {
    const { scene } = useGLTF('./models/Office_Chair.glb');
    return <primitive object={scene} {...props} />
}