import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const AverageVelocityChart = ({ data, onDateRangeSelect }) => {
    const svgRef = useRef();
    const brushRef = useRef();

    useEffect(() => {
        if (!data || data.length === 0) return;

        const margin = { top: 20, right: 30, bottom: 30, left: 40 };
        const height = 150; // Smaller height for summary chart
        const width = 1000;

        // Clear previous render
        d3.select(svgRef.current).selectAll("*").remove();

        const svg = d3.select(svgRef.current)
            .attr("viewBox", `0 0 ${width} ${height}`)
            .attr("preserveAspectRatio", "xMidYMid meet")
            .append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        const innerWidth = width - margin.left - margin.right;
        const innerHeight = height - margin.top - margin.bottom;

        // Parse dates if they are strings
        const parsedData = data.map(d => ({
            ...d,
            dateObj: new Date(d.date)
        }));

        // Scales
        const x = d3.scaleTime()
            .domain(d3.extent(parsedData, d => d.dateObj))
            .range([0, innerWidth]);

        const y = d3.scaleLinear()
            .domain([0, d3.max(parsedData, d => d.averageVelocity)])
            .nice()
            .range([innerHeight, 0]);

        // Axes
        svg.append("g")
            .attr("transform", `translate(0,${innerHeight})`)
            .call(d3.axisBottom(x));

        svg.append("g")
            .call(d3.axisLeft(y).ticks(5));

        // Line
        const line = d3.line()
            .x(d => x(d.dateObj))
            .y(d => y(d.averageVelocity));

        svg.append("path")
            .datum(parsedData)
            .attr("fill", "none")
            .attr("stroke", "steelblue")
            .attr("stroke-width", 2)
            .attr("d", line);

        // Brush
        const brush = d3.brushX()
            .extent([[0, 0], [innerWidth, innerHeight]])
            .on("end", (event) => {
                if (!event.selection) {
                    onDateRangeSelect(null);
                    return;
                }
                const [x0, x1] = event.selection;
                const startDate = x.invert(x0);
                const endDate = x.invert(x1);
                onDateRangeSelect({ start: startDate, end: endDate });
            });

        const brushGroup = svg.append("g")
            .attr("class", "brush")
            .call(brush);

        // Title
        svg.append("text")
            .attr("x", innerWidth / 2)
            .attr("y", -5)
            .attr("text-anchor", "middle")
            .style("font-size", "14px")
            .text("Average Velocity Over Time (Select range to filter)");

    }, [data, onDateRangeSelect]);

    return (
        <div style={{ width: '100%' }}>
            <svg ref={svgRef} style={{ width: '100%', height: 'auto' }}></svg>
        </div>
    );
};

export default AverageVelocityChart;
