import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const D3DonutChart = ({ data }) => {
    const svgRef = useRef();

    useEffect(() => {
        if (!data || data.length === 0) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        const width = 300;
        const height = 300;
        const radius = Math.min(width, height) / 2;

        const g = svg.append("g")
            .attr("transform", `translate(${width / 2},${height / 2})`);

        const color = d3.scaleOrdinal()
            .domain(data.map(d => d.name))
            .range(d3.schemeCategory10);

        const pie = d3.pie()
            .value(d => d.value)
            .sort(null);

        const path = d3.arc()
            .outerRadius(radius - 10)
            .innerRadius(radius * 0.6); // Inner radius for donut

        const label = d3.arc()
            .outerRadius(radius - 40)
            .innerRadius(radius - 40);

        const arc = g.selectAll(".arc")
            .data(pie(data))
            .enter().append("g")
            .attr("class", "arc");

        arc.append("path")
            .attr("d", path)
            .attr("fill", d => color(d.data.name))
            .attr("stroke", "white")
            .style("stroke-width", "2px");

        arc.append("text")
            .attr("transform", d => `translate(${path.centroid(d)})`)
            .attr("dy", "0.35em")
            .text(d => d.data.name)
            .style("text-anchor", "middle")
            .style("font-size", "10px")
            .style("fill", "white");

    }, [data]);

    return (
        <svg ref={svgRef} width={300} height={300} style={{ width: '100%', height: '100%' }} viewBox="0 0 300 300"></svg>
    );
};

export default D3DonutChart;
