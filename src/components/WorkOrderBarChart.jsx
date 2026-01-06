import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const NAMES = [
    "Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Grace", "Hank", "Ivy", "Jack",
    "Kathy", "Leo", "Mona", "Nina", "Oscar", "Paul", "Quincy", "Rita", "Sam", "Tina",
    "Uma", "Victor", "Wendy", "Xander", "Yara"
];

const WorkOrderBarChart = () => {
    const data = useMemo(() => {
        return NAMES.map(name => ({
            name,
            quantity: Math.floor(Math.random() * 150) + 20 // Random value between 20 and 170
        })).sort((a, b) => b.quantity - a.quantity); // Sort descending
    }, []);

    return (
        <div style={{ width: '100%', height: 800 }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    layout="vertical"
                    data={data}
                    margin={{
                        top: 20,
                        right: 30,
                        left: 40,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={80} />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ backgroundColor: '#333', color: '#fff', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Bar dataKey="quantity" fill="#8884d8" name="Work Orders" radius={[0, 4, 4, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={`hsl(${index * 10}, 70%, 50%)`} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default WorkOrderBarChart;
