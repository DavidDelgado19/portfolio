import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function Computer(props: Props) {
    const { scene } = useGLTF('./models/Gaming_Computer.glb');
    return <primitive object={scene} {...props} />
}