'use client';

import React from 'react';
import { AppBar, Toolbar, IconButton, Box, Typography, Breadcrumbs, Link } from '@mui/material';
import { HelpOutline, Settings, Notifications, Apps, Home } from '@mui/icons-material';

export default function TopNav() {
    return (
        <AppBar position="static" color="default" sx={{ backgroundColor: 'white', boxShadow: 'none', borderBottom: '1px solid #e0e0e0', py: 1 }}>
            <Toolbar sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                {/* Left: Title & Breadcrumbs */}
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#1a1a1a', lineHeight: 1.2 }}>Products Overview</Typography>
                    <Breadcrumbs separator="›" aria-label="breadcrumb" sx={{ fontSize: '0.85rem' }}>
                        <Link underline="hover" color="inherit" href="/" sx={{ display: 'flex', alignItems: 'center' }}>
                            <Home sx={{ mr: 0.5, fontSize: 'inherit' }} />
                        </Link>
                        <Typography color="text.primary" sx={{ fontSize: 'inherit' }}>Products</Typography>
                    </Breadcrumbs>
                </Box>

                {/* Right: Icons & Logo */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                    <IconButton size="small"><Apps fontSize="small" /></IconButton>
                    <IconButton size="small"><HelpOutline fontSize="small" /></IconButton>
                    <IconButton size="small"><Notifications fontSize="small" /></IconButton>
                    {/* Logo */}
                    <img src="/assets/brand_logo.png" alt="Logo" style={{ height: 32, marginLeft: 8 }} />
                </Box>
            </Toolbar>
        </AppBar>
    );
}
