import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const HighchartsMaintenanceChart = ({ data }) => {
    const options = {
        chart: {
            zoomType: 'xy'
        },
        title: {
            text: 'Maintenance Plan Quantity'
        },
        xAxis: {
            categories: data.map(d => d.month),
            crosshair: true
        },
        yAxis: [{ // Primary yAxis
            labels: {
                format: '{value}',
                style: {
                    color: Highcharts.getOptions().colors[1]
                }
            },
            title: {
                text: 'Quantity',
                style: {
                    color: Highcharts.getOptions().colors[1]
                }
            }
        }],
        tooltip: {
            shared: true
        },
        legend: {
            layout: 'vertical',
            align: 'left',
            x: 120,
            verticalAlign: 'top',
            y: 100,
            floating: true,
            backgroundColor:
                Highcharts.defaultOptions.legend.backgroundColor || // theme
                'rgba(255,255,255,0.25)'
        },
        series: [{
            name: 'Preventive',
            type: 'column',
            stacking: 'normal',
            data: data.map(d => d.preventive),
            color: '#8884d8'
        }, {
            name: 'Corrective',
            type: 'column',
            stacking: 'normal',
            data: data.map(d => d.corrective),
            color: '#82ca9d'
        }, {
            name: 'Predictive',
            type: 'column',
            stacking: 'normal',
            data: data.map(d => d.predictive),
            color: '#ffc658'
        }, {
            name: 'Total Planned',
            type: 'spline',
            data: data.map(d => d.totalPlanned),
            color: '#ff7300'
        }]
    };

    return (
        <HighchartsReact
            highcharts={Highcharts}
            options={options}
        />
    );
};

export default HighchartsMaintenanceChart;
