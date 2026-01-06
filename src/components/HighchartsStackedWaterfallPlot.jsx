import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const HighchartsStackedWaterfallPlot = ({ data }) => {
    // Transform data for Highcharts
    // data is array of { name: date, values: [{x, y}] }
    const series = data.map(group => ({
        name: group.name,
        data: group.values.map(v => [v.x, v.y]),
        type: 'spline',
        marker: {
            enabled: false
        }
    }));

    const options = {
        chart: {
            type: 'spline',
            zoomType: 'x'
        },
        title: {
            text: 'Stacked Waterfall Plot (Highcharts)'
        },
        xAxis: {
            title: {
                text: 'Frequency (Hz)'
            }
        },
        yAxis: {
            title: {
                text: 'Velocity (mm/s)'
            }
        },
        tooltip: {
            shared: true,
            crosshairs: true
        },
        plotOptions: {
            spline: {
                lineWidth: 2,
                states: {
                    hover: {
                        lineWidth: 3
                    }
                }
            }
        },
        series: series
    };

    return (
        <HighchartsReact
            highcharts={Highcharts}
            options={options}
        />
    );
};

export default HighchartsStackedWaterfallPlot;
