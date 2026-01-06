import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box } from '@mui/material';
import D3MaintenanceChart from './D3MaintenanceChart';
import RechartsMaintenanceChart from './RechartsMaintenanceChart';
import HighchartsMaintenanceChart from './HighchartsMaintenanceChart';
import D3PieChart from './D3PieChart';
import RechartsPieChart from './RechartsPieChart';
import HighchartsPieChart from './HighchartsPieChart';
import D3DonutChart from './D3DonutChart';
import RechartsDonutChart from './RechartsDonutChart';
import HighchartsDonutChart from './HighchartsDonutChart';

const pieData = [
    { name: 'Preventive', value: 400 },
    { name: 'Corrective', value: 300 },
    { name: 'Predictive', value: 300 },
    { name: 'Emergency', value: 200 },
];

// Mock Data for Maintenance Plan
// Stacked Bar: "Preventive", "Corrective", "Predictive"
// Line: "Total Planned"
const maintenanceData = [
    { month: 'Jan', preventive: 40, corrective: 24, predictive: 10, totalPlanned: 80 },
    { month: 'Feb', preventive: 30, corrective: 13, predictive: 20, totalPlanned: 65 },
    { month: 'Mar', preventive: 20, corrective: 58, predictive: 15, totalPlanned: 95 },
    { month: 'Apr', preventive: 27, corrective: 39, predictive: 10, totalPlanned: 80 },
    { month: 'May', preventive: 18, corrective: 48, predictive: 25, totalPlanned: 95 },
    { month: 'Jun', preventive: 23, corrective: 38, predictive: 15, totalPlanned: 80 },
    { month: 'Jul', preventive: 34, corrective: 43, predictive: 20, totalPlanned: 100 },
];

function Charts() {
    return (
        <Container maxWidth="xxl" sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom component="div" sx={{ mb: 4 }}>
                Maintenance Plan Charts Comparison
            </Typography>
            <div>
                <Grid container spacing={2}>
                    {/* D3 Chart */}
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>
                                    D3.js
                                </Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <D3MaintenanceChart data={maintenanceData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Recharts Chart */}
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>
                                    Recharts
                                </Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <RechartsMaintenanceChart data={maintenanceData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Highcharts Chart */}
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>
                                    Highcharts
                                </Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <HighchartsMaintenanceChart data={maintenanceData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Pie Charts Section */}
                <Typography variant="h4" gutterBottom component="div" sx={{ mt: 4, mb: 4 }}>
                    Maintenance Status Distribution (Pie)
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>D3.js Pie</Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <D3PieChart data={pieData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>Recharts Pie</Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <RechartsPieChart data={pieData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>Highcharts Pie</Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <HighchartsPieChart data={pieData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Donut Charts Section */}
                <Typography variant="h4" gutterBottom component="div" sx={{ mt: 4, mb: 4 }}>
                    Maintenance Status Distribution (Donut)
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>D3.js Donut</Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <D3DonutChart data={pieData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>Recharts Donut</Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <RechartsDonutChart data={pieData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} lg={4} size={4}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" gutterBottom>Highcharts Donut</Typography>
                                <Box sx={{ height: 400, width: '100%' }}>
                                    <HighchartsDonutChart data={pieData} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </div>

        </Container>
    );
}

export default Charts;
