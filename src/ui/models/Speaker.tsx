import { useGLTF } from "@react-three/drei"
import { useMemo } from "react";

type Props = {
    position: [number, number, number];
    scale: number;
    rotation: [number, number, number];
}

export default function Speaker(props: Props) {
    const { scene } = useGLTF('./models/Speaker.glb');
    const clonedScene = useMemo(() => scene.clone(), [scene]);
    return <primitive object={clonedScene} {...props} />
}