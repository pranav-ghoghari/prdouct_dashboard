'use client';

import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Collapse } from '@mui/material';
import { KeyboardArrowUp, KeyboardArrowDown, Description, GppGood, GppBad } from '@mui/icons-material';

export default function FilterBar({ products, onFilterChange, activeFilter }) {
    const [visible, setVisible] = useState(true);

    const total = products.length;
    const certified = products.filter(p => p.certified).length;
    const uncertified = products.filter(p => !p.certified).length;

    const getPercent = (count) => total === 0 ? '0.00' : ((count / total) * 100).toFixed(2);

    const handleToggle = () => setVisible(!visible);

    return (
        <Box sx={{ width: '100%', px: 3, py: 2 }}>
            <Collapse in={visible}>
                <Grid container spacing={2}>
                    {/* All Products */}
                    <Grid item xs={12} md={4}>
                        <Card
                            onClick={() => onFilterChange('all')}
                            sx={{
                                cursor: 'pointer',
                                border: activeFilter === 'all' ? '2px solid #0052cc' : 'none',
                                boxShadow: '0px 2px 4px rgba(0,0,0,0.05)',
                                borderRadius: 2
                            }}
                        >
                            <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2, '&:last-child': { pb: 2 } }}>
                                <Box sx={{ mr: 2, color: 'text.secondary' }}><Description fontSize="large" /></Box>
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="bold">All Products</Typography>
                                    <Typography variant="body2" color="text.secondary">{total} Products</Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Certified Products */}
                    <Grid item xs={12} md={4}>
                        <Card
                            onClick={() => onFilterChange('certified')}
                            sx={{
                                cursor: 'pointer',
                                border: activeFilter === 'certified' ? '2px solid #0052cc' : '1px solid transparent',
                                boxShadow: 1
                            }}
                        >
                            <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, '&:last-child': { pb: 2 } }}>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Box sx={{ mr: 2, color: '#0052cc' }}><GppGood fontSize="large" /></Box>
                                    <Box>
                                        <Typography variant="subtitle1" fontWeight="bold">Certified Products</Typography>
                                        <Typography variant="body2" color="text.secondary">{certified} Products</Typography>
                                    </Box>
                                </Box>
                                <Typography variant="h6" fontWeight="bold">{getPercent(certified)}%</Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Uncertified Products */}
                    <Grid item xs={12} md={4}>
                        <Card
                            onClick={() => onFilterChange('uncertified')}
                            sx={{
                                cursor: 'pointer',
                                border: activeFilter === 'uncertified' ? '2px solid #0052cc' : '1px solid transparent',
                                boxShadow: 1
                            }}
                        >
                            <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, '&:last-child': { pb: 2 } }}>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Box sx={{ mr: 2, color: '#d32f2f' }}><GppBad fontSize="large" /></Box>
                                    <Box>
                                        <Typography variant="subtitle1" fontWeight="bold">Uncertified Products</Typography>
                                        <Typography variant="body2" color="text.secondary">{uncertified} Products</Typography>
                                    </Box>
                                </Box>
                                <Typography variant="h6" fontWeight="bold">{getPercent(uncertified)}%</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Collapse>

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Button
                    onClick={handleToggle}
                    endIcon={visible ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                    sx={{ textTransform: 'none' }}
                >
                    {visible ? 'Hide Quick Filters' : 'Show Quick Filters'}
                </Button>
            </Box>
        </Box>
    );
}
