import React, { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Center } from '@react-three/drei'
import Shirt from './Shirt'

export default function App() {
  const [customColors, setCustomColors] = useState({
    wall: '#a3b899',
    sofa: '#3b5998',
    table: '#1a1a1a'
  })

  // Textures States
  const [wallTexture, setWallTexture] = useState('none')
  const [floorTexture, setFloorTexture] = useState('none')

  // Table Scale State (Sketch ke mutabiq standard constraints)
  const [tableScale, setTableScale] = useState({ x: 1.0, y: 0.6, z: 1.0 })
  const [totalPrice, setTotalPrice] = useState(45000)
  const [alertMessage, setAlertMessage] = useState('')

  // Strict Limits based on your specifications
  const LIMITS = {
    x: { min: 0.1, max: 1.5, label: 'Width' },
    y: { min: 0.3, max: 1.2, label: 'Height' },
    z: { min: 0.3, max: 1.5, label: 'Length' }
  }

  const handleScaleChange = (axis, value) => {
    if (value >= LIMITS[axis].max) {
      setAlertMessage(`⚠️ Max Table ${LIMITS[axis].label} Reached (${LIMITS[axis].max}m)!`);
      setTableScale({ ...tableScale, [axis]: LIMITS[axis].max });
    } else if (value <= LIMITS[axis].min) {
      setAlertMessage(`⚠️ Min Table ${LIMITS[axis].label} Reached (${LIMITS[axis].min}m)!`);
      setTableScale({ ...tableScale, [axis]: LIMITS[axis].min });
    } else {
      setAlertMessage('');
      setTableScale({ ...tableScale, [axis]: value });
    }
  }

  // Price updates automatically on scaling & premium textures
  useEffect(() => {
    const baseRoomAndSofaPrice = 35000
    const tableBasePrice = 10000
    
    const wallPremium = wallTexture !== 'none' ? 5000 : 0
    const floorPremium = floorTexture !== 'none' ? 4000 : 0

    const volume = tableScale.x * tableScale.y * tableScale.z
    const calculatedPrice = baseRoomAndSofaPrice + Math.round(tableBasePrice * volume) + wallPremium + floorPremium
    
    setTotalPrice(calculatedPrice)
  }, [tableScale, wallTexture, floorTexture])

  const handleBooking = () => {
    alert(`🎉 Order Initiated!\nEstimated Total: Rs. ${totalPrice.toLocaleString()}\nThank you for booking your custom layout design!`);
  }

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', fontFamily: 'sans-serif', margin: 0, padding: 0, overflow: 'hidden' }}>
      
      {/* ========================================================= */}
      {/* SIDEBAR: EXACTLY MATCHING YOUR SKETCH FLOW                 */}
      {/* ========================================================= */}
      <div style={{ width: '360px', padding: '20px', background: '#f8f9fa', overflowY: 'auto', boxSizing: 'border-box', borderRight: '1px solid #ddd', height: '100vh' }}>
        
        <h2 style={{ marginTop: 0, color: '#111', letterSpacing: '0.5px' }}>Select Design</h2>
        <hr style={{ border: '0.5px solid #eee', marginBottom: '20px' }} />
        
        {/* ESTIMATED PRICE CARD */}
        <div style={{ background: '#e8f5e9', padding: '15px', borderRadius: '8px', borderLeft: '5px solid #2e7d32', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, color: '#1b5e20', fontSize: '14px', fontWeight: 'bold' }}>Estimated Price:</h3>
          <p style={{ fontSize: '26px', fontWeight: 'bold', color: '#2e7d32', margin: '5px 0' }}>
            Rs. {totalPrice.toLocaleString()}
          </p>
          <small style={{ color: '#555', display: 'block', marginTop: '2px' }}>*Price updates automatically on scaling</small>
        </div>

        {alertMessage && (
          <div style={{ background: '#fff3cd', color: '#856404', padding: '12px', borderRadius: '6px', border: '1px solid #ffeeba', marginBottom: '15px', fontSize: '13px', fontWeight: 'bold' }}>
            {alertMessage}
          </div>
        )}

        {/* 1. WALL TEXTURE DROPDOWN */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', fontSize: '14px', color: '#333' }}>Wall Texture:</label>
          <select value={wallTexture} onChange={(e) => setWallTexture(e.target.value)} style={{ width: '100%', height: '38px', borderRadius: '4px', border: '1px solid #ccc', padding: '5px', fontSize: '14px', background: '#fff' }}>
            <option value="none">Plain Solid Color</option>
            <option value="brick1">Classic Red Brick 1 (+Rs.5,000)</option>
            <option value="brick2">Modern Grey Brick 2 (+Rs.5,000)</option>
          </select>
        </div>

        {/* 2. FLOOR TEXTURE DROPDOWN */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', fontSize: '14px', color: '#333' }}>Floor Texture:</label>
          <select value={floorTexture} onChange={(e) => setFloorTexture(e.target.value)} style={{ width: '100%', height: '38px', borderRadius: '4px', border: '1px solid #ccc', padding: '5px', fontSize: '14px', background: '#fff' }}>
            <option value="none">Plain Standard Floor</option>
            <option value="wood1">Premium Wood Panel 1 (+Rs.4,000)</option>
            <option value="wood2">Rustic Wood Panel 2 (+Rs.4,000)</option>
          </select>
        </div>

        {/* 3. WALL COLOR (Conditional) */}
        {wallTexture === 'none' && (
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', fontSize: '14px' }}>Wall Color:</label>
            <input type="color" value={customColors.wall} style={{ width: '100%', height: '38px', padding: 0, border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
              onChange={(e) => setCustomColors({ ...customColors, wall: e.target.value })} />
          </div>
        )}

        {/* 4. SOFA COLOR */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', fontSize: '14px' }}>Sofa Color:</label>
          <input type="color" value={customColors.sofa} style={{ width: '100%', height: '38px', padding: 0, border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
            onChange={(e) => setCustomColors({ ...customColors, sofa: e.target.value })} />
        </div>

        {/* 5. TABLE COLOR */}
        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', fontSize: '14px' }}>Table Color:</label>
          <input type="color" value={customColors.table} style={{ width: '100%', height: '38px', padding: 0, border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
            onChange={(e) => setCustomColors({ ...customColors, table: e.target.value })} />
        </div>

        <hr style={{ border: '0.5px solid #eee', margin: '20px 0' }} />
        <h3 style={{ color: '#222', fontSize: '16px', marginBottom: '15px' }}>Table Dimension</h3>

        {/* WIDTH SLIDER (0.1 to 1.5 as per sketch) */}
        <div style={{ marginBottom: '14px', background: '#fff', padding: '12px', borderRadius: '6px', border: '1px solid #eef0f2' }}>
          <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', color: '#555' }}>Table Width (X): {tableScale.x.toFixed(2)} m (Range: 0.1 - 1.5)</label>
          <input type="range" min="0.1" max="1.5" step="0.05" value={tableScale.x} style={{ width: '100%', marginTop: '8px', cursor: 'pointer' }}
            onChange={(e) => handleScaleChange('x', parseFloat(e.target.value))} />
        </div>

        {/* HEIGHT SLIDER */}
        <div style={{ marginBottom: '14px', background: '#fff', padding: '12px', borderRadius: '6px', border: '1px solid #eef0f2' }}>
          <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', color: '#555' }}>Table Height (Y): {tableScale.y.toFixed(2)} m</label>
          <input type="range" min="0.3" max="1.2" step="0.05" value={tableScale.y} style={{ width: '100%', marginTop: '8px', cursor: 'pointer' }}
            onChange={(e) => handleScaleChange('y', parseFloat(e.target.value))} />
        </div>

        {/* LENGTH SLIDER */}
        <div style={{ marginBottom: '25px', background: '#fff', padding: '12px', borderRadius: '6px', border: '1px solid #eef0f2' }}>
          <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', color: '#555' }}>Table Length (Z): {tableScale.z.toFixed(2)} m</label>
          <input type="range" min="0.3" max="1.5" step="0.05" value={tableScale.z} style={{ width: '100%', marginTop: '8px', cursor: 'pointer' }}
            onChange={(e) => handleScaleChange('z', parseFloat(e.target.value))} />
        </div>

        {/* 6. BOOK YOUR DESIGN ACTION BUTTON */}
        <button 
          onClick={handleBooking}
          style={{ width: '100%', height: '48px', background: '#1e88e5', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          onMouseOver={(e) => e.target.style.background = '#1565c0'}
          onMouseOut={(e) => e.target.style.background = '#1e88e5'}
        >
          Book your Design
        </button>
      </div>

      {/* 3D CANVAS VIEWPORT */}
      <div style={{ flex: 1, height: '100vh', position: 'relative', background: '#1e1e1e' }}>
        <Canvas camera={{ position: [5, 6, 8], fov: 50 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[8, 12, 8]} intensity={1.3} castShadow />
          <pointLight position={[-8, -8, -8]} intensity={0.3} />

          <Center>
            <Shirt customColors={customColors} tableScale={tableScale} wallTexture={wallTexture} floorTexture={floorTexture} />
          </Center>

          <OrbitControls enableZoom={true} minDistance={3} maxDistance={15} />
        </Canvas>
      </div>

    </div>
  )
}