import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const SingleLineChart = ({ data }) => {
    const svgRef = useRef();

    useEffect(() => {
        if (!data) return;

        const margin = { top: 20, right: 30, bottom: 30, left: 40 };
        // Make it responsive or fixed height, user asked for width 12 (grid size), so it will fill container.
        // We'll use a viewBox or get width from container, but for simplicity let's use a fixed aspect ratio or 100% width.
        // Since we are in a Grid item, 100% width is good.
        const height = 300;
        const width = 1000; // Base width for viewBox

        // Clear previous render
        d3.select(svgRef.current).selectAll("*").remove();

        const svg = d3.select(svgRef.current)
            .attr("viewBox", `0 0 ${width} ${height}`)
            .attr("preserveAspectRatio", "xMidYMid meet")
            .append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        const innerWidth = width - margin.left - margin.right;
        const innerHeight = height - margin.top - margin.bottom;

        // Scales
        const x = d3.scaleLinear()
            .domain(d3.extent(data.values, d => d.x))
            .range([0, innerWidth]);

        const y = d3.scaleLinear()
            .domain([0, d3.max(data.values, d => d.y)])
            .nice()
            .range([innerHeight, 0]);

        // Axes
        svg.append("g")
            .attr("transform", `translate(0,${innerHeight})`)
            .call(d3.axisBottom(x));

        svg.append("g")
            .call(d3.axisLeft(y));

        // Line
        const line = d3.line()
            .x(d => x(d.x))
            .y(d => y(d.y));

        svg.append("path")
            .datum(data.values)
            .attr("fill", "none")
            .attr("stroke", "gray")
            .attr("stroke-width", 2)
            .attr("d", line);

        // Title
        svg.append("text")
            .attr("x", innerWidth / 2)
            .attr("y", -5)
            .attr("text-anchor", "middle")
            .style("font-size", "16px")
            .text(data.name);

    }, [data]);

    if (!data) return <div style={{ textAlign: 'center', padding: '20px' }}>Select a series to view details</div>;

    return (
        <div style={{ width: '100%' }}>
            <svg ref={svgRef} style={{ width: '100%', height: 'auto' }}></svg>
        </div>
    );
};

export default SingleLineChart;
