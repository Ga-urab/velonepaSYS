import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Typography, Box, TextField, Button, useMediaQuery, TablePagination,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import { Skeleton } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import { SysNavigation } from '../components/sysNavigation';
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
import { useAuth } from '../hooks/useContext';
import { useRouter } from "next/router";

const SEARCH_OPTIONS = [
  { label: 'All', value: '' },
  { label: 'Cash', value: 'cash' },
  { label: 'Received Goal Bonus', value: 'receivedGoalBonus' },
  { label: 'Platform Fee', value: 'platformFee' },
  { label: 'Promo Bonus discounts for Customer', value: 'promoBonus' },
  { label: 'Blue Zone Bonus', value: 'blueBonus' },
  { label: 'Our Bank Transfer', value: 'ourBank' },
  { label: 'Manual Charge', value: 'manualCharge' },
];

export default function TransactionsTable() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const router = useRouter();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Special dropdown search
  const [selectedSearchTerm, setSelectedSearchTerm] = useState(SEARCH_OPTIONS[0]);

  // Normal free text search (driver)
  const [normalSearchText, setNormalSearchText] = useState('');
  const [normalSearchTrigger, setNormalSearchTrigger] = useState(''); // triggers search on Enter

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const { isLoggedIn, isAdmin, userCode, isDev, isAuthChecked} = useAuth();

const fetchTransactions = async () => {
  setLoading(true);
  setError(null);

  try {
    let startStr = '';
    let endStr = '';

    if (startDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      startStr = start.toISOString();
    }

    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      endStr = end.toISOString();
    }

    const url = new URL(`${backendUrl}/transactions/all`);
    url.searchParams.append('page', (page + 1).toString());
    url.searchParams.append('limit', rowsPerPage.toString());

    if (selectedSearchTerm.value) {
      url.searchParams.append('search', selectedSearchTerm.value);
    }

    if (normalSearchTrigger.trim()) {
      url.searchParams.append('normalSearch', normalSearchTrigger.trim());
    }

    if (startStr) url.searchParams.append('startDate', startStr);
    if (endStr) url.searchParams.append('endDate', endStr);
    url.searchParams.append('sortOrder', sortOrder);

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`Error ${res.status}`);

    const data = await res.json();
    setTransactions(data.data || []);
    setTotalTransactions(data.total || 0);
  } catch (err) {
    setError(err.message || 'Unknown error');
  } finally {
    setLoading(false);
  }
};
 useEffect(() => {
    fetchTransactions();
  }, [page, rowsPerPage, selectedSearchTerm, normalSearchTrigger, startDate, endDate, sortOrder]);

  useEffect(() => {
    if (isAuthChecked) {
      if (!isLoggedIn || !isAdmin) {
        router.replace('/login'); // or '/' or any other page
      }
    }
  }, [isAuthChecked, isLoggedIn, isAdmin, router]);

  // If auth is not yet checked or user is not admin, don’t render page content
  if (!isAuthChecked || !isLoggedIn || !isAdmin) {
    return null; // or a loading spinner
  }
 
  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    setPage(0);
  };

  return (

    <>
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
        {/* Normal free text search */}
<TextField
  label="Search driver"
  variant="outlined"
  size="small"
  value={normalSearchText}
  onChange={(e) => {
    setNormalSearchText(e.target.value);
    // If cleared, immediately trigger search for all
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


        {/* Special predefined search dropdown */}
        <Autocomplete
          options={SEARCH_OPTIONS}
          value={selectedSearchTerm}
          onChange={(event, newValue) => {
            setSelectedSearchTerm(newValue || SEARCH_OPTIONS[0]);
            setPage(0);
          }}
          getOptionLabel={(option) => option.label}
          sx={{ width: isMobile ? '100%' : 300 }}
          renderInput={(params) => (
            <TextField {...params} label="Filter by category" size="small" variant="outlined" />
          )}
          disableClearable={false}
          clearOnEscape
        />

        <Button variant="outlined" size="small" onClick={toggleSortOrder}>
          Sort Date: {sortOrder === 'asc' ? 'Oldest First' : 'Newest First'}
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

      {error && (
        <Typography color="error" sx={{ textAlign: 'center', mb: 2 }}>
          {error}
        </Typography>
      )}

      <TableContainer component={Paper} sx={{ maxWidth: '95%', margin: 'auto' }}>
        <Table size="small" aria-label="transactions table">
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              {/* <TableCell>Driver ID</TableCell> */}
              {!isMobile && <TableCell>Driver</TableCell>}
              {/* <TableCell>Category ID</TableCell> */}
              {!isMobile && <TableCell>Category</TableCell>}
              <TableCell align="right">Amount</TableCell>
              {/* <TableCell>Document</TableCell> */}
              {/* {!isMobile && <TableCell>Initiated By</TableCell>} */}
              {!isMobile && <TableCell>Comment</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading
              ? Array.from(new Array(rowsPerPage)).map((_, idx) => (
                  <TableRow key={idx}>
                    {Array.from(new Array(9)).map((__, i) => (
                      <TableCell key={i}>
                        <Skeleton variant="text" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    No transactions found.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((t, idx) => (
                  <TableRow key={t._id || idx}>
                    <TableCell>{t.date}</TableCell>
                    {/* <TableCell>{t.driverId}</TableCell> */}
                    {!isMobile && <TableCell>{t.driver}</TableCell>}
                    {/* <TableCell>{t.categoryId}</TableCell> */}
                    {!isMobile && <TableCell>{t.category}</TableCell>}
                    <TableCell align="right">{t.amount}</TableCell>
                    <TableCell>{t.document}</TableCell>
                    {/* {!isMobile && <TableCell>{t.initiatedBy}</TableCell>} */}
                    {!isMobile && <TableCell>{t.comment}</TableCell>}
                  </TableRow>
                ))
              )}
          </TableBody>
        </Table>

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
            Total Cash This Page: {transactions.reduce((sum, t) => sum + (Number(t.amount) || 0), 0).toFixed(2)}
          </Typography>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50, 100]}
            component="div"
            count={totalTransactions}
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
