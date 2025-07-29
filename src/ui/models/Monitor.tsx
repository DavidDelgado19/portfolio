import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function Monitor(props: Props) {
    const { scene } = useGLTF('./models/Monitor.glb');
    return <primitive object={scene} {...props} />
}