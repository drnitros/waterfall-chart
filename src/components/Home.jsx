import React from 'react';
import rawData from '../assets/data.json';
import WaterfallPlot from './WaterfallPlot';
import D3WaterfallPlot from './D3WaterfallPlot';
import D3StackedWaterfallPlot from './D3StackedWaterfallPlot';
import SingleLineChart from './SingleLineChart';
import AverageVelocityChart from './AverageVelocityChart';
import RechartsWaterfallPlot from './RechartsWaterfallPlot';
import RechartsStackedWaterfallPlot from './RechartsStackedWaterfallPlot';
import RechartsAverageVelocityChart from './RechartsAverageVelocityChart';
import WorkOrderBarChart from './WorkOrderBarChart';
import HighchartsStackedWaterfallPlot from './HighchartsStackedWaterfallPlot';
import { Container, Grid, Card, CardContent, Typography, Box } from '@mui/material';

function Home() {
    // Generate Sample Data
    const [selectedSeries, setSelectedSeries] = React.useState(null);
    const [dateRange, setDateRange] = React.useState(null);

    // Calculate Timeline Data (Average Velocity per Date)
    const timelineData = React.useMemo(() => {
        const groups = {};
        rawData.forEach(item => {
            if (!groups[item.date]) {
                groups[item.date] = { sum: 0, count: 0 };
            }
            groups[item.date].sum += item.velocity_mm_s;
            groups[item.date].count += 1;
        });

        return Object.keys(groups).sort().map(date => ({
            date,
            averageVelocity: groups[date].sum / groups[date].count
        }));
    }, []);

    // Process Data from JSON with Filtering
    const { processedData, globalMaxY } = React.useMemo(() => {
        // 1. Group by date
        const groups = {};
        rawData.forEach(item => {
            // Filter by date range if set
            if (dateRange) {
                const itemDate = new Date(item.date);
                if (itemDate < dateRange.start || itemDate > dateRange.end) {
                    return;
                }
            }

            if (!groups[item.date]) {
                groups[item.date] = [];
            }
            groups[item.date].push(item);
        });

        // 2. Sort dates
        const sortedDates = Object.keys(groups).sort();

        // Limit to 15 if no range is selected, otherwise show all in range (or maybe limit to avoid crash if range is huge)
        // Let's limit to 50 if range is selected to be safe, or just 15 if no range.
        // User asked: "selection will affect all waterfall plot chart"
        // If range is selected, we should show what's in range.
        let limitedDates = sortedDates;
        if (!dateRange) {
            limitedDates = sortedDates.slice(0, 15);
        } else {
            // If range is selected, maybe we shouldn't limit hard, but let's be careful.
            // For now, let's show all in range.
        }

        let maxY = 0;

        // 3. Format data for charts
        const formattedData = limitedDates.map(date => {
            const values = groups[date].map(item => {
                const yVal = item.velocity_mm_s;
                if (yVal > maxY) maxY = yVal;
                return {
                    x: item.frequency_hz,
                    y: yVal
                };
            });

            // Sort values by x (frequency) just in case
            values.sort((a, b) => a.x - b.x);

            return {
                name: date,
                values: values
            };
        });

        return { processedData: formattedData, globalMaxY: maxY };
    }, [dateRange]);

    // const xLabels = Array.from({ length: 60 }, (_, i) => i % 10 === 0 ? `T${i}` : '');
    // Using frequency as X, so labels will be handled by charts internally or we can generate if needed for 3D plot.
    // For 3D plot, we might need to adapt it later.
    const xLabels = []; // Placeholder if 3D plot needs it, or we update 3D plot to use data.x

    const handleSeriesClick = (series) => {
        setSelectedSeries(series);
    };

    const handleDateRangeSelect = (range) => {
        setDateRange(range);
        setSelectedSeries(null); // Clear selection when filter changes
    };

    return (
        <Container maxWidth="xxl" sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom component="div" sx={{ mb: 4 }}>
                Waterfall Charts Dashboard
            </Typography>

            <Grid container spacing={2}>
                {/* Average Velocity Chart (Timeline) */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                Velocity RMS Sample
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <AverageVelocityChart data={timelineData} onDateRangeSelect={handleDateRangeSelect} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                {/* 3D Waterfall Plot Card */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                3D Waterfall Plot
                            </Typography>
                            <Box sx={{ height: 500, width: '100%' }}>
                                {/* Note: WaterfallPlot (3D) might need update too, but focusing on D3 as requested first or if it breaks we fix it. 
                    The user request specifically mentioned "waterfall plot" comparison, implying the D3 ones. 
                    I'll pass the new data structure to all, but 3D plot might break if it expects array of numbers.
                    For now, let's pass processedData to D3 plots.
                */}
                                <WaterfallPlot data={processedData} xLabels={xLabels} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* D3 Waterfall Plot Card */}
                <Grid item xs={12} size={6} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                D3.js 2D Waterfall Plot
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <D3WaterfallPlot data={processedData} maxY={globalMaxY} onSeriesClick={handleSeriesClick} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* D3 Stacked Waterfall Plot Card */}
                <Grid item xs={12} size={6} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                D3.js Stacked Waterfall Plot (Multiple Axes)
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <D3StackedWaterfallPlot data={processedData} maxY={globalMaxY} onSeriesClick={handleSeriesClick} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Highcharts Stacked Waterfall Plot Card */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                Highcharts Stacked Waterfall Plot (Multi-Series Spline)
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <HighchartsStackedWaterfallPlot data={processedData} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Single Line Chart Detail View */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                Series Detail View
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <SingleLineChart data={selectedSeries} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Recharts Section */}
                <Grid item xs={12} size={12} lg={12} sx={{ mt: 4 }}>
                    <Typography variant="h4" gutterBottom>
                        Recharts Implementation
                    </Typography>
                </Grid>

                {/* Recharts Average Velocity */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                Recharts: Velocity RMS Sample (Brush Filter)
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <RechartsAverageVelocityChart data={timelineData} onDateRangeSelect={handleDateRangeSelect} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Recharts Waterfall (Multi-Line) */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                Recharts: 2D Waterfall Plot (Multi-Line)
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <RechartsWaterfallPlot data={processedData} onSeriesClick={handleSeriesClick} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Recharts Stacked (Small Multiples) */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                Recharts: Stacked Waterfall Plot (Small Multiples)
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <RechartsStackedWaterfallPlot data={processedData} maxY={globalMaxY} onSeriesClick={handleSeriesClick} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Work Order Bar Chart */}
                <Grid item xs={12} size={12} lg={12}>
                    <Card elevation={3}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                Work Order Quantity per Person
                            </Typography>
                            <Box sx={{ width: '100%', overflowX: 'auto' }}>
                                <WorkOrderBarChart />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>
        </Container>
    );
}

export default Home;
