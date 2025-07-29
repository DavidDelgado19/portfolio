import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function Lamp(props: Props) {
    const { scene } = useGLTF('./models/Lamp_Round_Floor.glb');
    return <primitive object={scene} {...props} />
}