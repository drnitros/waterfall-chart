import React from 'react';
import {
    ComposedChart,
    Line,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

const RechartsMaintenanceChart = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
                data={data}
                margin={{
                    top: 20,
                    right: 20,
                    bottom: 20,
                    left: 20,
                }}
            >
                <CartesianGrid stroke="#f5f5f5" />
                <XAxis dataKey="month" scale="band" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="preventive" stackId="a" fill="#8884d8" />
                <Bar dataKey="corrective" stackId="a" fill="#82ca9d" />
                <Bar dataKey="predictive" stackId="a" fill="#ffc658" />
                <Line type="monotone" dataKey="totalPlanned" stroke="#ff7300" />
            </ComposedChart>
        </ResponsiveContainer>
    );
};

export default RechartsMaintenanceChart;
