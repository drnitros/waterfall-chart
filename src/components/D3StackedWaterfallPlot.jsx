import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const D3StackedWaterfallPlot = ({ data, maxY, onSeriesClick }) => {
    const svgRef = useRef();

    useEffect(() => {
        if (!data || data.length === 0) return;

        const xOffset = 30;
        const yOffset = 20;
        const totalXOffset = data.length * xOffset;
        const totalYOffset = data.length * yOffset;

        // Individual chart dimensions
        const chartWidth = 600;
        const chartHeight = 200;

        const margin = { top: 20 + totalYOffset, right: 30 + totalXOffset, bottom: 30, left: 40 };
        const width = chartWidth + margin.left + margin.right + totalXOffset;
        const height = chartHeight + margin.top + margin.bottom + totalYOffset;

        // Clear previous render
        d3.select(svgRef.current).selectAll("*").remove();

        const svg = d3.select(svgRef.current)
            .attr("width", width)
            .attr("height", height)
            .append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        const color = d3.scaleLinear()
            .domain([0, data.length - 1])
            .range([d3.interpolateBlues(1), d3.interpolateBlues(0.3)]); // Dark blue (oldest) to Pale blue (newest)

        // Calculate global X domain
        const allX = data.flatMap(d => d.values.map(v => v.x));
        const xMin = d3.min(allX);
        const xMax = d3.max(allX);

        // Render in reverse order
        for (let index = data.length - 1; index >= 0; index--) {
            const series = data[index];
            const tx = index * xOffset;
            const ty = -index * yOffset;

            const g = svg.append("g")
                .attr("transform", `translate(${tx}, ${ty})`);

            // Scales for this specific series
            const x = d3.scaleLinear()
                .domain([xMin, xMax])
                .range([0, chartWidth]);

            const y = d3.scaleLinear()
                .domain([0, maxY || d3.max(series.values, d => d.y)]) // Use global maxY if provided
                .nice()
                .range([chartHeight, 0]);

            // Axes
            g.append("g")
                .attr("transform", `translate(0,${chartHeight})`)
                .call(d3.axisBottom(x).ticks(5));

            g.append("g")
                .call(d3.axisLeft(y).ticks(5));

            // Line
            const line = d3.line()
                .x(d => x(d.x))
                .y(d => y(d.y));

            g.append("path")
                .datum(series.values)
                .attr("fill", "none")
                .attr("stroke", color(index))
                .attr("stroke-width", 2)
                .attr("d", line)
                .style("cursor", "pointer")
                .on("mouseover", function () {
                    d3.select(this)
                        .attr("stroke-width", 4)
                        .attr("stroke", "orange");
                    d3.select(this.parentNode).raise();
                })
                .on("mouseout", function () {
                    d3.select(this)
                        .attr("stroke-width", 2)
                        .attr("stroke", color(index));
                })
                .on("click", function (event, d) {
                    console.log("Clicked series:", series.name, d);
                    if (onSeriesClick) onSeriesClick(series);
                });

            // Series Label
            g.append("text")
                .attr("x", chartWidth + 5)
                .attr("y", y(series.values[series.values.length - 1].y))
                .attr("dy", ".35em")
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

export default D3StackedWaterfallPlot;
