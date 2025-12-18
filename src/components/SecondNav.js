'use client';

import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab, Button, Stack } from '@mui/material';
import { Add } from '@mui/icons-material';

export default function SecondNav({ totalCount }) {
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
        if (newValue !== 0) {
            // Requirement: click of ‘Drafts’ and ‘Archived’ loads a new empty/dummy component.
            // This will be handled in parent or here by conditionally rendering.
            // For now, just state change.
            console.log("Tab changed to " + newValue);
        }
    };

    return (
        <Box sx={{ px: 3, pt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
            {/* Left: Product Count */}
            <Typography variant="h5" sx={{ fontWeight: '800', color: '#0052cc', fontSize: '1.5rem', fontFamily: 'Inter' }}>
                {totalCount} <Box component="span" sx={{ color: '#1a1a1a', fontWeight: '800', marginLeft: 1 }}>Products</Box>
            </Typography>

            {/* Center: Tabs */}
            <Tabs
                value={value}
                onChange={handleChange}
                textColor="primary"
                indicatorColor="primary"
                sx={{
                    '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem', minWidth: 80, px: 2, color: '#666' },
                    '& .Mui-selected': { color: '#0052cc !important' },
                    '& .MuiTabs-indicator': { height: 3, borderRadius: '3px 3px 0 0' }
                }}
            >
                <Tab label="Products" />
                <Tab label="Drafts" />
                <Tab label="Archived" />
            </Tabs>

            {/* Right: Buttons */}
            <Stack direction="row" spacing={2}>
                <Button variant="contained" startIcon={<Add />} sx={{ backgroundColor: 'black', '&:hover': { backgroundColor: '#333' }, textTransform: 'none' }}>
                    Create
                </Button>
                <Button variant="outlined" sx={{ textTransform: 'none', color: 'text.primary', borderColor: '#e0e0e0' }}>
                    Actions ...
                </Button>
            </Stack>
        </Box>
    );
}
