import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const D3WaterfallPlot = ({ data, maxY, onSeriesClick }) => {
    const svgRef = useRef();

    useEffect(() => {
        if (!data || data.length === 0) return;

        const xOffset = 20;
        const yOffset = 15;
        const totalXOffset = data.length * xOffset;
        const totalYOffset = data.length * yOffset;

        const margin = { top: 20 + totalYOffset, right: 30 + totalXOffset, bottom: 30, left: 40 };
        const width = 800 - margin.left - margin.right + totalXOffset;
        const height = 400 - margin.top - margin.bottom + totalYOffset;

        // Clear previous render
        d3.select(svgRef.current).selectAll("*").remove();

        const svg = d3.select(svgRef.current)
            .attr("width", width + margin.left + margin.right)
            .attr("height", height + margin.top + margin.bottom)
            .append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        // Calculate global X domain
        const allX = data.flatMap(d => d.values.map(v => v.x));
        const xMin = d3.min(allX);
        const xMax = d3.max(allX);

        // Scales
        const x = d3.scaleLinear()
            .domain([xMin, xMax])
            .range([0, width - totalXOffset]); // Adjust range to fit within the offset area

        const y = d3.scaleLinear()
            .domain([0, maxY || d3.max(data, d => d3.max(d.values, v => v.y))])
            .nice()
            .range([height - totalYOffset, 0]); // Adjust range

        const color = d3.scaleSequential()
            .domain([0, data.length])
            .interpolator(() => "gray"); // Requested gray color

        // Axes
        svg.append("g")
            .attr("transform", `translate(0,${height - totalYOffset})`)
            .call(d3.axisBottom(x));

        svg.append("g")
            .call(d3.axisLeft(y));

        // Lines
        const line = d3.line()
            .x(d => x(d.x))
            .y(d => y(d.y));

        // Render in reverse order so that earlier series (bottom-left) are drawn on top of later series (top-right)
        for (let index = data.length - 1; index >= 0; index--) {
            const series = data[index];

            // Offset: Right and Up
            // "Right top" -> +X, -Y
            const tx = index * xOffset;
            const ty = -index * yOffset;

            const seriesGroup = svg.append("g")
                .attr("transform", `translate(${tx}, ${ty})`);

            seriesGroup.append("path")
                .datum(series.values)
                .attr("fill", "none")
                .attr("stroke", color(index))
                .attr("stroke-width", 1.5)
                .attr("d", line)
                .style("cursor", "pointer")
                .on("mouseover", function () {
                    d3.select(this)
                        .attr("stroke-width", 4)
                        .attr("stroke", "orange"); // Highlight color
                    d3.select(this.parentNode).raise();
                })
                .on("mouseout", function () {
                    d3.select(this)
                        .attr("stroke-width", 1.5)
                        .attr("stroke", color(index));
                })
                .on("click", function (event, d) {
                    console.log("Clicked series:", series.name, d);
                    if (onSeriesClick) onSeriesClick(series);
                });

            // Add label at the end of the line
            seriesGroup.append("text")
                .attr("transform", `translate(${width - totalXOffset},${y(series.values[series.values.length - 1].y)})`)
                .attr("dy", ".35em")
                .attr("text-anchor", "start")
                .style("fill", color(index))
                .text(series.name);
        }

    }, [data, maxY, onSeriesClick]);

    return (
        <div style={{ width: '100%', overflowX: 'auto' }}>
            <svg ref={svgRef}></svg>
        </div>
    );
};

export default D3WaterfallPlot;
