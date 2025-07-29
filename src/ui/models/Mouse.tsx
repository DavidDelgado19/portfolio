import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function Mouse(props: Props) {
    const { scene } = useGLTF('./models/Computer_Mouse.glb');
    return <primitive object={scene} {...props} />
}