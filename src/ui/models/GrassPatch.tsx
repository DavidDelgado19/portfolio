import { useGLTF } from "@react-three/drei"

type Props = {
    position: [number, number, number];
    scale: number;
}
export default function GrassPatch(props: Props) {
    const { scene } = useGLTF('./models/Grass_Patch.glb');

    return <primitive object={scene} {...props} />
}