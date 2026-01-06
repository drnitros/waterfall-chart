import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RechartsWaterfallPlot = ({ data, onSeriesClick }) => {
    // Transform data for Recharts: [{ x: freq, "date1": val1, "date2": val2, ... }]
    const chartData = useMemo(() => {
        if (!data || data.length === 0) return [];

        // Collect all unique X values
        const allX = new Set();
        data.forEach(series => {
            series.values.forEach(point => allX.add(point.x));
        });
        const sortedX = Array.from(allX).sort((a, b) => a - b);

        // Create data points
        return sortedX.map(x => {
            const point = { x };
            data.forEach(series => {
                const val = series.values.find(v => v.x === x);
                if (val) {
                    point[series.name] = val.y;
                }
            });
            return point;
        });
    }, [data]);

    if (!data || data.length === 0) return null;

    // Generate colors (gray as requested for uniformity, or we can use the blue gradient if desired? 
    // The user asked to "make the 3 component that created using D3 js into rechart js".
    // The D3 WaterfallPlot (2D) is Gray.
    // The D3 StackedWaterfallPlot is Fading Blue.
    // So RechartsWaterfallPlot should be Gray.

    return (
        <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" type="number" domain={['auto', 'auto']} label={{ value: 'Frequency (Hz)', position: 'insideBottomRight', offset: -10 }} />
                    <YAxis label={{ value: 'Velocity (mm/s)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    {data.map((series, index) => (
                        <Line
                            key={series.name}
                            type="monotone"
                            dataKey={series.name}
                            stroke="gray"
                            strokeWidth={1.5}
                            dot={false}
                            activeDot={{ r: 8 }}
                            onClick={() => onSeriesClick && onSeriesClick(series)}
                            style={{ cursor: 'pointer' }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RechartsWaterfallPlot;
