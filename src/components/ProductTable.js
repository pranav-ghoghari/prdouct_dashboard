'use client';

import React, { useState, useMemo } from 'react';
import { DataGrid, GridToolbarContainer, GridToolbarFilterButton, GridToolbarColumnsButton, GridToolbarDensitySelector, GridToolbarExport } from '@mui/x-data-grid';
import { Box, TextField, InputAdornment, Chip, Avatar, IconButton, Typography, Stack, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { Search, ContentCopy, MoreHoriz, ViewWeek, FilterList, ViewList } from '@mui/icons-material';

// Custom Toolbar to match design: Search on left, Filter/Manange buttons on right
function CustomToolbar({ onSearch, searchText }) {
    return (
        <GridToolbarContainer sx={{ justifyContent: 'space-between', p: 1 }}>
            <TextField
                variant="outlined"
                size="small"
                placeholder="Search"
                value={searchText}
                onChange={(e) => onSearch(e.target.value)}
                InputProps={{
                    startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>,
                    sx: { borderRadius: 5, backgroundColor: 'white', ml: 1 }
                }}
                sx={{ width: 300 }}
            />
            <Box sx={{ display: 'flex', gap: 1 }}>
                <GridToolbarFilterButton startIcon={<FilterList />} sx={{ color: 'text.secondary', textTransform: 'none' }} />
                {/* "Group" icon - static placeholder based on design */}
                <ButtonWithIcon icon={<ViewList />} label="Group" />
                <GridToolbarColumnsButton startIcon={<ViewWeek />} sx={{ color: 'text.secondary', textTransform: 'none' }} />
            </Box>
        </GridToolbarContainer>
    );
}

function ButtonWithIcon({ icon, label }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: 'text.secondary', mx: 1 }}>
            {React.cloneElement(icon, { fontSize: 'small', sx: { mr: 0.5 } })}
            <Typography variant="button" sx={{ textTransform: 'none', fontSize: 13 }}>{label}</Typography>
        </Box>
    )
}

export default function ProductTable({ products }) {
    const [searchText, setSearchText] = useState('');

    const columns = useMemo(() => [
        {
            field: 'product_name',
            headerName: 'Product Name',
            flex: 1.5,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar src={params.row.product_image} variant="rounded" sx={{ width: 30, height: 30 }} />
                    <Typography variant="body2">{params.value}</Typography>
                </Box>
            )
        },
        {
            field: 'product_type',
            headerName: 'Product Type',
            flex: 1,
            type: 'singleSelect',
            valueOptions: [...new Set(products.map(p => p.product_type))]
        },
        {
            field: 'brand_name',
            headerName: 'Brand',
            flex: 1,
            type: 'singleSelect', // Enable dropdown filter
            valueOptions: [...new Set(products.map(p => p.brand_name))],
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar src={params.row.brand_image} sx={{ width: 20, height: 20 }} />
                    <Typography variant="body2">{params.value}</Typography>
                </Box>
            )
        },
        {
            field: 'ifric_id',
            headerName: 'IFRIC ID',
            flex: 1.5,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                    <Typography variant="body2" noWrap sx={{ maxWidth: 100 }}>{params.value}</Typography>
                    <IconButton size="small"><ContentCopy fontSize="inherit" /></IconButton>
                </Box>
            )
        },
        { field: 'batch_number', headerName: 'Batch', flex: 0.8 },
        {
            field: 'created_at',
            headerName: 'Created',
            flex: 1,
            type: 'dateTime',
            valueGetter: (value) => new Date(value) // Ensure Date object
        },
        {
            field: 'certified',
            headerName: 'Certificate',
            flex: 1,
            type: 'boolean', // Built-in boolean filter
            renderCell: (params) => (
                <Chip
                    label={params.value ? 'Certified' : 'Uncertified'}
                    size="small"
                    sx={{
                        bgcolor: params.value ? '#e8f5e9' : '#eceff1',
                        color: params.value ? '#2e7d32' : '#37474f',
                        fontWeight: 'bold',
                        borderRadius: 1
                    }}
                />
            )
        },
        {
            field: 'actions',
            headerName: '',
            flex: 0.2,
            sortable: false,
            renderCell: () => <IconButton><MoreHoriz /></IconButton>
        }
    ], [products]);

    // Universal Search Filter
    const filteredRows = useMemo(() => {
        if (!searchText) return products;
        const lower = searchText.toLowerCase();
        return products.filter(row =>
            Object.values(row).some(val =>
                String(val).toLowerCase().includes(lower)
            )
        );
    }, [products, searchText]);

    return (
        <Box sx={{ width: '100%', height: 600, bgcolor: 'white', p: 1 }}>
            <DataGrid
                rows={filteredRows}
                columns={columns}
                initialState={{
                    pagination: { paginationModel: { pageSize: 5 } }, // Requirement: Records per page must work. Start with 5 or 10.
                }}
                pageSizeOptions={[5, 10, 20]} // Requirement: Records per page must work (5,10,20)
                checkboxSelection
                disableRowSelectionOnClick
                slots={{
                    toolbar: () => <CustomToolbar onSearch={setSearchText} searchText={searchText} />,
                }}
                sx={{
                    border: 'none',
                    '& .MuiDataGrid-columnHeaders': {
                        backgroundColor: '#f8f9fa',
                        color: '#666',
                        fontWeight: 600,
                        borderBottom: '1px solid #eee',
                    },
                    '& .MuiDataGrid-row:hover': {
                        backgroundColor: '#f9f9f9',
                    }
                }}
            />
        </Box>
    );
}
