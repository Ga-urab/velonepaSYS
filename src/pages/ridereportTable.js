import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Typography, Box, TextField, Button, useMediaQuery, TablePagination, Skeleton,
  MenuItem
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

import { useAuth } from '../hooks/useContext';
import { SysNavigation } from '../components/sysNavigation';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

const sortableFields = [
  { value: 'pickupDate', label: 'Pickup Date' },
  { value: 'mileageKm', label: 'Mileage, km' },
  { value: 'fareInYangoPro', label: 'Fare in Yango Pro' },
  { value: 'cash', label: 'Cash' },
  { value: 'card', label: 'Card' },
  { value: 'corporatePayment', label: 'Corporate payment' },
  { value: 'tip', label: 'Tip' },
  { value: 'promotion', label: 'Promotion' },
  { value: 'bonuses', label: 'Bonuses' },
  { value: 'serviceFee', label: 'Service fee' },
  { value: 'partnerFee', label: 'Partner fee' },
  { value: 'otherPayments', label: 'Other payments' },
  { value: 'partnerRidePayments', label: 'Partner ride payments' },
];

export default function RideReportTable() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const router = useRouter();
  const { isLoggedIn, isAdmin, isAuthChecked } = useAuth();

  // Redirect non-admin users after auth check


  // Your existing states, fetch, handlers, and render below...

  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [normalSearchText, setNormalSearchText] = useState('');
  const [normalSearchTrigger, setNormalSearchTrigger] = useState('');

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [sortOrder, setSortOrder] = useState('desc');
  const [sortField, setSortField] = useState('pickupDate');

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRides, setTotalRides] = useState(0);

  const formatLocalDate = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const fetchRides = async () => {
    setLoading(true);
    setError(null);
    try {
      const startStr = formatLocalDate(startDate);
      const endStr = formatLocalDate(endDate);

      const url = new URL(`${backendUrl}/ridereport/all`);
      url.searchParams.append('page', (page + 1).toString());
      url.searchParams.append('limit', rowsPerPage.toString());

      if (normalSearchTrigger.trim()) {
        url.searchParams.append('search', normalSearchTrigger.trim());
      }
      if (startStr) url.searchParams.append('startDate', startStr);
      if (endStr) url.searchParams.append('endDate', endStr);

      url.searchParams.append('sortOrder', sortOrder);
      url.searchParams.append('sortField', sortField);

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`Error ${res.status}`);

      const data = await res.json();
      const ridesArray = data.data || data || [];
      setRides(ridesArray);
      setTotalRides(data.total || ridesArray.length);
    } catch (err) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchRides();
  }, [page, rowsPerPage, normalSearchTrigger, startDate, endDate, sortOrder, sortField]);
  useEffect(() => {
    if (isAuthChecked) {
      if (!isLoggedIn || !isAdmin) {
        router.replace('/login');  // or your preferred route
      }
    }
  }, [isAuthChecked, isLoggedIn, isAdmin, router]);

  // Show nothing (or a spinner) until auth is checked and user is admin
  if (!isAuthChecked || !isLoggedIn || !isAdmin) {
    return null;
  }

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    setPage(0);
  };

  const displayValue = (val) => {
    if (val === null || val === undefined || val === '') return '-';
    return val;
  };

  return (
    <>
      {/* Filters */}
      <SysNavigation />
      <Box
        sx={{
          maxWidth: '95%',
          margin: 'auto',
          mt: 8,
          mb: 2,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <TextField
          label="Search driver"
          variant="outlined"
          size="small"
          value={normalSearchText}
          onChange={(e) => {
            setNormalSearchText(e.target.value);
            if (e.target.value === '') {
              setNormalSearchTrigger('');
              setPage(0);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setNormalSearchTrigger(normalSearchText.trim());
              setPage(0);
            }
          }}
          sx={{ width: isMobile ? '100%' : 200 }}
        />

        {/* Sort field selector */}
        <TextField
          select
          size="small"
          label="Sort By"
          value={sortField}
          onChange={(e) => {
            setSortField(e.target.value);
            setPage(0);
          }}
          sx={{ width: isMobile ? '100%' : 200 }}
        >
          {sortableFields.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        {/* Sort order toggle */}
        <Button variant="outlined" size="small" onClick={toggleSortOrder} sx={{ whiteSpace: 'nowrap' }}>
          Sort Order: {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
          {sortOrder === 'asc' ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
        </Button>

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Start Date"
            value={startDate}
            onChange={(newVal) => {
              setStartDate(newVal);
              setPage(0);
            }}
            renderInput={(params) => <TextField {...params} size="small" />}
            maxDate={endDate || undefined}
          />

          <DatePicker
            label="End Date"
            value={endDate}
            onChange={(newVal) => {
              setEndDate(newVal);
              setPage(0);
            }}
            renderInput={(params) => <TextField {...params} size="small" />}
            minDate={startDate || undefined}
          />

          <Button
            variant="outlined"
            size="small"
            onClick={() => {
              setStartDate(null);
              setEndDate(null);
              setPage(0);
            }}
          >
            Clear Dates
          </Button>
        </LocalizationProvider>
      </Box>

      {/* Error */}
      {error && (
        <Typography color="error" sx={{ textAlign: 'center', mb: 2 }}>
          {error}
        </Typography>
      )}

      {/* Table */}
      <TableContainer component={Paper} sx={{ maxWidth: '95%', margin: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              {!isMobile && <TableCell>Status</TableCell>}
              <TableCell>Order Code</TableCell>
              {!isMobile && <TableCell>Driver</TableCell>}
              {!isMobile && <TableCell>Vehicle</TableCell>}
              <TableCell>Pickup Date</TableCell>
              <TableCell>Completion Date</TableCell>
              {!isMobile && <TableCell>Address</TableCell>}
              <TableCell align="right">Mileage</TableCell>
              <TableCell align="right">Fare</TableCell>
              {!isMobile && <TableCell>Cash</TableCell>}
              {!isMobile && <TableCell>Card</TableCell>}
              {!isMobile && <TableCell>Bonuses</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading
              ? Array.from(new Array(rowsPerPage)).map((_, idx) => (
                  <TableRow key={idx}>
                    {Array.from(new Array(13)).map((__, i) => (
                      <TableCell key={i}>
                        <Skeleton variant="text" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : rides.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={13} align="center">
                    No ride reports found.
                  </TableCell>
                </TableRow>
              ) : (
                rides.map((r, idx) => (
                  <TableRow key={r._id || idx}>
                    <TableCell>{displayValue(r._id)}</TableCell>
                    {!isMobile && <TableCell>{displayValue(r.status)}</TableCell>}
                    <TableCell>{displayValue(r.orderCode)}</TableCell>
                    {!isMobile && <TableCell>{displayValue(r.driver2)}</TableCell>}
                    {!isMobile && <TableCell>{displayValue(r.vehicle2)}</TableCell>}
                    <TableCell>{displayValue(r.pickupDate)}</TableCell>
                    <TableCell>{displayValue(r.completionDate)}</TableCell>
                    {!isMobile && <TableCell>{displayValue(r.address)}</TableCell>}
                    <TableCell align="right">{displayValue(r['mileageKm'])}</TableCell>
                    <TableCell align="right">{displayValue(r['fareInYangoPro'])}</TableCell>
                    {!isMobile && <TableCell>{displayValue(r.cash)}</TableCell>}
                    {!isMobile && <TableCell>{displayValue(r.card)}</TableCell>}
                    {!isMobile && <TableCell>{displayValue(r.bonuses)}</TableCell>}
                  </TableRow>
                ))
              )}
          </TableBody>
        </Table>

        {/* Pagination */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: '95%',
            margin: 'auto',
            pt: 1,
          }}
        >
          <Typography variant="subtitle2" color="text.secondary">
            Total Fare This Page: {rides.reduce((sum, r) => sum + (Number(r['Fare in Yango Pro']) || 0), 0).toFixed(2)}
          </Typography>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50, 100]}
            component="div"
            count={totalRides}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(event, newPage) => setPage(newPage)}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(parseInt(event.target.value, 10));
              setPage(0);
            }}
          />
        </Box>
      </TableContainer>
    </>
  );
}
