import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Grid, Line } from '@react-three/drei';
import * as THREE from 'three';

const WaterfallPlot = ({ data = [], xLabels = [] }) => {
    // Calculate global max Y for scaling if needed, or just for axis labels
    const maxY = useMemo(() => {
        if (!data.length) return 10;
        return Math.max(...data.flatMap(s => s.values.map(v => v.y)));
    }, [data]);

    const lines = useMemo(() => {
        const items = [];
        const zSpacing = 5; // Increased offset
        // Scale X to fit reasonably. Frequency goes to ~60. 
        // Let's keep 1 unit = 1 Hz for simplicity, or scale down if too wide.
        const xScale = 0.5;
        const yScale = 10; // Scale up Y for visibility since velocity is small

        data.forEach((series, zIndex) => {
            const points = [];
            series.values.forEach((value) => {
                const x = value.x * xScale;
                const z = zIndex * zSpacing;
                const y = value.y * yScale;
                points.push(new THREE.Vector3(x, y, z));
            });

            // Color gradient based on series index for distinct lines
            // const color = new THREE.Color().setHSL(zIndex / data.length, 1, 0.5);
            const color = "gray"; // Requested gray color

            items.push({
                points: points,
                color: color,
                key: `series-${zIndex}`,
                name: series.name
            });
        });
        return items;
    }, [data]);

    if (!data.length) return null;

    // Calculate center to look at
    // Assuming all series have similar X range
    const maxFreq = data[0]?.values[data[0].values.length - 1]?.x || 60;
    const centerX = (maxFreq * 0.5) / 2;
    const centerZ = (data.length * 5) / 2; // Updated for zSpacing = 5
    const yScale = 10;
    const displayMaxY = maxY * yScale;

    return (
        <div style={{ width: '100%', height: '100%', minHeight: '400px' }}>
            <Canvas camera={{ position: [40, 40, 40], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />

                <group position={[-centerX, 0, -centerZ]}>
                    {lines.map((line) => (
                        <Line
                            key={line.key}
                            points={line.points}
                            color={line.color}
                            lineWidth={3}
                        />
                    ))}

                    {/* X Axis Labels (Simplified: 0, 10, 20... max) */}
                    {[0, 10, 20, 30, 40, 50, 60].map((val) => (
                        <Text
                            key={`x-${val}`}
                            position={[val * 0.5, 0, -1]}
                            rotation={[-Math.PI / 2, 0, 0]}
                            fontSize={0.5}
                            color="black"
                            anchorX="center"
                            anchorY="middle"
                        >
                            {val}
                        </Text>
                    ))}

                    {/* Z Axis Labels (Series Names) */}
                    {data.map((series, index) => (
                        <Text
                            key={`z-${index}`}
                            position={[-1, 0, index * 5]} // Updated for zSpacing = 5
                            rotation={[-Math.PI / 2, 0, Math.PI / 2]}
                            fontSize={0.4}
                            color="black"
                            anchorX="center"
                            anchorY="middle"
                        >
                            {series.name.split(' ')[0]} {/* Show date part only if long */}
                        </Text>
                    ))}

                    <Grid
                        position={[centerX - 0.6, 0, centerZ - 0.6]}
                        args={[maxFreq * 0.5 + 5, data.length * 5 + 2]} // Updated for zSpacing = 5
                        cellSize={1.2}
                        cellThickness={1}
                        cellColor="#6f6f6f"
                        sectionSize={3.6}
                        sectionThickness={1.5}
                        sectionColor="#9d4b4b"
                        fadeDistance={100} // Increased fade distance
                        fadeStrength={1}
                        followCamera={false}
                        infiniteGrid={true}
                    />

                    {/* Y Axis Line */}
                    <Line
                        points={[new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, displayMaxY, 0)]}
                        color="black"
                        lineWidth={2}
                    />

                    {/* Y Axis Labels */}
                    {[0, maxY / 2, maxY].map((val) => (
                        <Text
                            key={`y-${val}`}
                            position={[-0.5, val * yScale, 0]}
                            fontSize={0.5}
                            color="black"
                            anchorX="right"
                            anchorY="middle"
                        >
                            {val.toFixed(3)}
                        </Text>
                    ))}

                </group>

                <OrbitControls target={[0, 0, 0]} />
            </Canvas>
        </div>
    );
};

export default WaterfallPlot;
