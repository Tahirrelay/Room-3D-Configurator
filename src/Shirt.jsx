import React, { useLayoutEffect } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'

export default function Shirt({ customColors, tableScale, wallTexture, floorTexture }) {
  const { scene } = useGLTF('/shirt.glb')

  // Textures loading strictly from public/textures/
  const textures = useTexture({
    brick1: '/textures/brick1.jfif',
    brick2: '/textures/brick2.jfif',
    wood1: '/textures/wood1.jfif',
    wood2: '/textures/wood2.jfif'
  })

  // Set textures settings independently
  Object.values(textures).forEach((tex) => {
    if (tex) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping
      tex.colorSpace = THREE.SRGBColorSpace
    }
  })

  // Specific custom tiling ratios for wall vs floor
  if (textures.brick1) textures.brick1.repeat.set(4, 3)
  if (textures.brick2) textures.brick2.repeat.set(4, 3)
  if (textures.wood1) textures.wood1.repeat.set(2.5, 2.5)
  if (textures.wood2) textures.wood2.repeat.set(2.5, 2.5)

  useLayoutEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        
        // Clone material for absolute structural separation
        if (!child.material.isCloned) {
          child.material = child.material.clone()
          child.material.isCloned = true
        }

        const meshName = child.name.toLowerCase()
        const matName = child.material.name ? child.material.name.toLowerCase() : ''

        // Exact height calculations to avoid collision
        const worldPosition = new THREE.Vector3()
        child.getWorldPosition(worldPosition)
        const height = worldPosition.y

        // -------------------------------------------------------------
        // 1. SOFA / CUSHIONS / FABRICS
        // -------------------------------------------------------------
        if (
          meshName.includes('sofa') || meshName.includes('pillow') || 
          meshName.includes('fabric') || meshName.includes('couch') || 
          matName.includes('sofa') || matName.includes('fabric')
        ) {
          child.material.map = null
          child.material.color.set(customColors.sofa)
          child.scale.set(1, 1, 1)
        }
        
        // -------------------------------------------------------------
        // 2. CENTER TABLE
        // -------------------------------------------------------------
        else if (meshName.includes('table') || meshName.includes('desk') || meshName.includes('cube') || meshName.includes('center')) {
          if (height < 0.2) { 
            child.material.map = null 
            child.material.color.set(customColors.table)
            child.scale.set(tableScale.x, tableScale.y, tableScale.z)
          } else {
            child.material.color.set(customColors.sofa)
            child.scale.set(1, 1, 1)
          }
        }
        
        // -------------------------------------------------------------
        // 3. FLOOR / GROUND (Strictly targeting horizontal base meshes)
        // -------------------------------------------------------------
        else if (meshName.includes('floor') || meshName.includes('ground') || meshName.includes('plane') || height < -0.4) {
          // STRICT CHECK: Floor par sirf floorTexture array (wood) lagay ga!
          if (floorTexture !== 'none' && textures[floorTexture]) {
            child.material.map = textures[floorTexture]
            child.material.color.set('#ffffff')
          } else {
            child.material.map = null
            child.material.color.set('#cccccc') // Standard clean neutral floor color
          }
        }

        // -------------------------------------------------------------
        // 4. WALLS TARGET (Strictly targeting background upright backplanes)
        // -------------------------------------------------------------
        else {
          // STRICT CHECK: Wall par sirf wallTexture array (brick) lagay ga!
          if (wallTexture !== 'none' && textures[wallTexture]) {
            child.material.map = textures[wallTexture]
            child.material.color.set('#ffffff') // Reset base color so brick pattern is completely clear
          } else {
            child.material.map = null
            child.material.color.set(customColors.wall) // Fallback to custom color state
          }
        }

        child.material.needsUpdate = true
      }
    })
  }, [scene, customColors.wall, customColors.sofa, customColors.table, tableScale, wallTexture, floorTexture, textures])

  return (
    <group scale={0.65} position={[0, -1.2, 0]} rotation={[0, -Math.PI / 4, 0]}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload('/shirt.glb')