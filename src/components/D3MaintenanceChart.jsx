import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const D3MaintenanceChart = ({ data }) => {
    const svgRef = useRef();

    useEffect(() => {
        if (!data || data.length === 0) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        const margin = { top: 20, right: 30, bottom: 40, left: 40 };
        const width = 400 - margin.left - margin.right;
        const height = 300 - margin.top - margin.bottom;

        const g = svg.append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        // Keys for stacking
        const keys = ["preventive", "corrective", "predictive"];
        const stack = d3.stack().keys(keys);
        const stackedData = stack(data);

        // Scales
        const x = d3.scaleBand()
            .domain(data.map(d => d.month))
            .range([0, width])
            .padding(0.2);

        const y = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.totalPlanned + 20)]) // Add some padding
            .range([height, 0]);

        // Color palette
        const color = d3.scaleOrdinal()
            .domain(keys)
            .range(["#8884d8", "#82ca9d", "#ffc658"]);

        // Axes
        g.append("g")
            .attr("transform", `translate(0,${height})`)
            .call(d3.axisBottom(x));

        g.append("g")
            .call(d3.axisLeft(y));

        // Bars
        g.selectAll(".serie")
            .data(stackedData)
            .enter().append("g")
            .attr("fill", d => color(d.key))
            .selectAll("rect")
            .data(d => d)
            .enter().append("rect")
            .attr("x", d => x(d.data.month))
            .attr("y", d => y(d[1]))
            .attr("height", d => y(d[0]) - y(d[1]))
            .attr("width", x.bandwidth());

        // Line
        const line = d3.line()
            .x(d => x(d.month) + x.bandwidth() / 2)
            .y(d => y(d.totalPlanned));

        g.append("path")
            .datum(data)
            .attr("fill", "none")
            .attr("stroke", "#ff7300")
            .attr("stroke-width", 2)
            .attr("d", line);

        // Legend
        const legend = svg.append("g")
            .attr("font-family", "sans-serif")
            .attr("font-size", 10)
            .attr("text-anchor", "end")
            .selectAll("g")
            .data([...keys, "Total Planned"].reverse())
            .enter().append("g")
            .attr("transform", (d, i) => `translate(0,${i * 20})`);

        legend.append("rect")
            .attr("x", width + 20)
            .attr("width", 19)
            .attr("height", 19)
            .attr("fill", d => d === "Total Planned" ? "#ff7300" : color(d));

        legend.append("text")
            .attr("x", width + 15)
            .attr("y", 9.5)
            .attr("dy", "0.32em")
            .text(d => d);

    }, [data]);

    return (
        <svg ref={svgRef} width={400} height={300} style={{ width: '100%', height: '100%' }} viewBox="0 0 400 300"></svg>
    );
};

export default D3MaintenanceChart;
