import * as THREE from "three";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ThreeElement() {
  const currentRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {});

  useEffect(() => {
    for (let i = 0; i < groupRef.current!.children.length; i++) {
      const mesh = groupRef.current!.children[i] as THREE.Mesh;
      mesh.geometry = currentRef.current!.geometry;
      mesh.position.x = i * 2;
    }
  });

  return (
    <>
      <directionalLight position={[5, 5, 5]} color="white" intensity={1.2} />
      <group ref={groupRef}>
        <mesh ref={currentRef} position={[0, 0, 0]}>
          <sphereGeometry args={[1, 32, 16]} />
          <meshBasicMaterial wireframe color={"green"} />
        </mesh>
        <mesh>
          <meshBasicMaterial
            color={"red"}
            visible={true}
            transparent={false}
            opacity={1}
            side={THREE.FrontSide}
            alphaTest={1}
            depthTest={true}
            depthWrite={true}
          />
        </mesh>
        <mesh>
          <meshLambertMaterial
            color={"red"}
            visible={true}
            transparent={false}
            opacity={1}
            side={THREE.FrontSide}
            alphaTest={1}
            depthTest={true}
            depthWrite={true}
            emissive={"black"}
          />{" "}
          // 반사각이없는거 흑이나 나무
        </mesh>
        <mesh>
          <meshPhongMaterial
            color={"red"}
            visible={true}
            transparent={false}
            opacity={1}
            side={THREE.FrontSide}
            alphaTest={1}
            depthTest={true}
            depthWrite={true}
            emissive={"black"}
            specular={"#fff"}
            shininess={15} // 숫자가 커질수록 반사 각이 커짐
            flatShading={true} // 불리언값  단면으로 랜더링해라 true 하면 각진표현이 나옴
          />
          // 플라스틱 유리 철 제질등의 메쉬를 만들때 반사를하는 제질
        </mesh>
        <mesh>
          <meshNormalMaterial />
          {/* 프론트 사이드에 방향에 있는 백터가 노말벡터임
          퐁 메터리얼에 면마다 나아가는 방향이 노말벡터임 
          이노말 벡터로 인해서 반사각이 표현됨
          메쉬노말 머터리얼은 벡터값을 rgb값으로 바꾼거임 그래서 부드럽게 잘 이어져 있는지 확인하는 용에어 사용됨 */}
        </mesh>
      </group>
    </>
  );
}
