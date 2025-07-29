import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function LightDesk(props: Props) {
    const { scene } = useGLTF('./models/Light_Desk.glb');
    return <primitive object={scene} {...props} />
}