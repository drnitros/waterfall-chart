import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { interpolateBlues } from 'd3-scale-chromatic';
import { scaleLinear } from 'd3-scale';

const RechartsStackedWaterfallPlot = ({ data, maxY, onSeriesClick }) => {
    if (!data || data.length === 0) return null;

    // Color scale: Dark blue (oldest/index 0) to Pale blue (newest/last index)
    // Actually, in the D3 version:
    // domain([0, data.length - 1]).range([d3.interpolateBlues(1), d3.interpolateBlues(0.3)])
    // So index 0 is Blue(1) (Dark), index N is Blue(0.3) (Pale).
    // We can replicate this logic.

    const getColor = (index, total) => {
        const t = 1 - (index / (total - 1)) * 0.7; // Maps 0 -> 1, N -> 0.3
        return interpolateBlues(t);
    };

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {data.map((series, index) => (
                <div key={series.name} style={{ width: '100%', height: 150, border: '1px solid #eee', padding: '5px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px', color: getColor(index, data.length) }}>
                        {series.name}
                    </div>
                    <ResponsiveContainer>
                        <LineChart data={series.values} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="x" type="number" domain={['auto', 'auto']} hide />
                            <YAxis domain={[0, maxY || 'auto']} hide />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="y"
                                stroke={getColor(index, data.length)}
                                strokeWidth={2}
                                dot={false}
                                onClick={() => onSeriesClick && onSeriesClick(series)}
                                style={{ cursor: 'pointer' }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            ))}
        </div>
    );
};

export default RechartsStackedWaterfallPlot;
