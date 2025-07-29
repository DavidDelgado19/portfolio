import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
    rotation : [number, number, number];
}

export default function FlowerPot(props: Props) {
    const { scene } = useGLTF('./models/Flower_Pot.glb');
    return <primitive object={scene} {...props} />
}