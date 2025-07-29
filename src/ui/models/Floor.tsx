import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
}

export default function Floor(props: Props) {
    const { scene } = useGLTF('./models/Floor_Quarter.glb');
    return <primitive object={scene} {...props} />
}