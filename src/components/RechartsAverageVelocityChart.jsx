import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush } from 'recharts';

const RechartsAverageVelocityChart = ({ data, onDateRangeSelect }) => {
    if (!data || data.length === 0) return null;

    // Transform data if needed, but data is [{ date, averageVelocity }]
    // Recharts XAxis can handle categorical data (date strings) or we can use time scale.
    // Since we want a Brush that returns indices or values, categorical is easiest for "start/end" indices,
    // but time scale is better for visuals.
    // Let's use categorical (default) for XAxis with dataKey="date".

    const handleBrushChange = (result) => {
        if (!result || !result.startIndex === undefined || !result.endIndex === undefined) {
            onDateRangeSelect(null);
            return;
        }
        const startDate = new Date(data[result.startIndex].date);
        const endDate = new Date(data[result.endIndex].date);
        onDateRangeSelect({ start: startDate, end: endDate });
    };

    return (
        <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="averageVelocity" stroke="steelblue" strokeWidth={2} dot={false} />
                    <Brush dataKey="date" height={30} stroke="#8884d8" onChange={handleBrushChange} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RechartsAverageVelocityChart;
