import React, { useEffect, useState } from 'react';
import {
  Table,Autocomplete, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Typography, Box, CircularProgress, Dialog, DialogTitle, DialogContent, IconButton, TextField, Button, useMediaQuery, TablePagination
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { useTheme } from '@mui/material/styles';
import { format } from 'date-fns'; 
import CloseIcon from '@mui/icons-material/Close';
import EditOutlined from '@mui/icons-material/EditOutlined';
import DeleteOutline from '@mui/icons-material/DeleteOutline';
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline';
import CancelOutlined from '@mui/icons-material/CancelOutlined';
import Stack from '@mui/material/Stack';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import { Skeleton } from '@mui/material';
import { useAuth } from '../hooks/useContext';
import { SysNavigation } from '../components/sysNavigation';
import { useRouter } from "next/router";

export default function Contractors({  onRefetch }) {
    const theme = useTheme();
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const { isLoggedIn, isAdmin, userCode, isDev, isAuthChecked, isOfficial} = useAuth();
console.log(isAdmin,"admin")
  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const [selectedRemarks, setSelectedRemarks] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedContractorName, setSelectedContractorName] = useState('');
const [editing, setEditing] = useState(false);
const [editedRemark, setEditedRemark] = useState('');
const [currentEditIndex, setCurrentEditIndex] = useState(null);
const [newRemark, setNewRemark] = useState('');
const [searchInput, setSearchInput] = useState('');
const [sortField, setSortField] = useState('dateAdded');  // default sort field
const [sortDirection, setSortDirection] = useState('desc'); // default order
  const allowedSortFieldsFrontend = ['fullName', 'stage', 'status']; // adjust if needed
const [dateRange, setDateRange] = useState([null, null]); // [startDate, endDate]
const cellWidths = {
  fullName: 180,
  phoneNumber: 140,
  stage: 120,
  status: 120,
  latestRemark: 250,
  allRemarks: 100,
};
const [remarker, setRemarker] = useState(() => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('loggedInUser');
    if (user) {
      try {
        return JSON.parse(user).code; 
      } catch {
        return '';
      }
    }
  }
  return ''; 
});
const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
const fixedOptions = [
  "Call not recieved",
  "Moved to Next Step",
  "Not Intrested anymore",
  "Will start soon"
];
const [page, setPage] = useState(0);
const [rowsPerPage, setRowsPerPage] = useState(10);
const [totalContractors, setTotalContractors] = useState(0);
const [searchText, setSearchText] = useState('');
const users = [
  { name: 'Bishal', code: 'Bishal 002', password: '002Bishal@321' },
  { name: 'Sushil', code: 'Sushil 001', password: 'Sushil001123@' },
  { name: 'Admin', code: 'admin', password: 'adminpass' },
  { name: 'Customer Service', code: 'customerService', password: 'service@customer' },
];
const stageOptions = [
  'All', 'First trip','Photo check', 'Logging in to Pro'
  // add your actual stage values here
];

const partnershipTermOptions = [
  'All', 'Sushil 001', 'Bishal 002', 'FacebookWorkTerm001', 'VelonepaTest', 'on Staff', "Yango Organic"
  // add your actual partnership terms here
];

const remarksOptions = [
  'All',
  'with',
  'without',
  // Replace with actual remark values
];
const [remarksFilter, setRemarksFilter] = useState('');
const [remarksText, setRemarksText] = useState('');
const [loggedIn, setLoggedIn] = useState(false);
const [loginData, setLoginData] = useState({ code: '', password: '' });
const [loginError, setLoginError] = useState('');
const [loggedInUser, setLoggedInUser] = useState(null);
const [startDate, setStartDate] = useState(null); // Date | null
const [endDate, setEndDate] = useState(null);     // Date | null
const [stageFilter, setStageFilter] = useState('');
const [dateSortOrder, setDateSortOrder] = useState('desc'); // 'asc' or 'desc'
const [partnershipTermFilter, setPartnershipTermFilter] = useState('');
let selectedStatus = "";
useEffect(() => {
  fetchContractors();
}, [
  page,
  rowsPerPage,
  searchText,
  startDate,
  endDate,
  stageFilter,
  partnershipTermFilter,
  dateSortOrder,
  remarksFilter,
  remarksText, 
]);


useEffect(() => {
  if (isAuthChecked) {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }
}, [isLoggedIn, isAuthChecked, router]);

useEffect(() => {
  const savedUser = localStorage.getItem('loggedInUser');
  if (savedUser) {
    setLoggedIn(true);
    setLoggedInUser(JSON.parse(savedUser));
  }
}, []);
const getLoggedInUserCode = () => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('loggedInUser');
    if (user) {
      try {
        return JSON.parse(user).code || '';
      } catch {
        return '';
      }
    }
  }
  return '';
};
const fetchContractors = async () => {
  setLoading(true);
  try {
    const savedUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const code = savedUser?.code || '';

const formatDateLocal = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const startDateStr = startDate ? formatDateLocal(startDate) : '';
const endDateStr = endDate ? formatDateLocal(endDate) : '';

    let url = `${backendUrl}/contractors/all?page=${page + 1}&limit=${rowsPerPage}&search=${encodeURIComponent(searchText)}&code=${code}`;

    if (startDateStr) url += `&startDate=${startDateStr}`;
    if (endDateStr) url += `&endDate=${endDateStr}`;

    if (stageFilter) url += `&stage=${encodeURIComponent(stageFilter)}`;
    if (partnershipTermFilter) url += `&partnershipTerm=${encodeURIComponent(partnershipTermFilter)}`;
    if (remarksFilter && remarksFilter !== 'All') url += `&remarksFilter=${encodeURIComponent(remarksFilter)}`;


if (remarksText) {
  url += `&remarksContains=${encodeURIComponent(remarksText)}`;
}
    if (dateSortOrder) url += `&sortOrder=${encodeURIComponent(dateSortOrder)}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Error: ${response.status}`);

    const json = await response.json();
    setContractors(json.data);
    setTotalContractors(json.total);
  } catch (err) {
    setError(err.message || 'Unknown error');
  } finally {
    setLoading(false);
  }
};


const handleRemarksChange = (event, newValue) => {
  setRemarksFilter(newValue);
  setPage(0);
};

const handleStageChange = (event, newValue) => {
  setStageFilter(newValue === 'All' ? '' : newValue);
  setPage(0);
};

const handlePartnershipTermChange = (event, newValue) => {
  setPartnershipTermFilter(newValue === 'All' ? '' : newValue);
  setPage(0);
};
const startEditing = (index, currentText) => {
  setEditing(true);
const textOnly = typeof currentText === 'string' ? currentText : currentText.text;
setEditedRemark(textOnly);
  setCurrentEditIndex(index);
};

const handleUpdateRemark = async (index) => {
  const contractorIndex = contractors.findIndex(c => c.fullName === selectedContractorName);
  const contractor = contractors[contractorIndex];
  if (!contractor) return;

  try {
    const res = await fetch(`${backendUrl}/contractors/${contractor.contractorId}/remarks/${index}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ remark: editedRemark }),
    });

    if (!res.ok) throw new Error('Failed to update remark');

    // Update remarks in dialog
const updatedRemarks = [...selectedRemarks];
updatedRemarks[index] = {
  ...updatedRemarks[index],
  text: editedRemark,
  timestamp: new Date().toISOString(), // optional
};

    setSelectedRemarks(updatedRemarks);

    // Update latest remark in main contractors list
    const updatedContractors = [...contractors];
    updatedContractors[contractorIndex].remarks = updatedRemarks;
    setContractors(updatedContractors);

    // Reset edit state
    setEditing(false);
    setEditedRemark('');
    setCurrentEditIndex(null);
  } catch (err) {
    alert(err.message);
  }
};

const handleAddRemark = async () => {
  const contractorIndex = contractors.findIndex(c => c.fullName === selectedContractorName);
  const contractor = contractors[contractorIndex];
  if (!contractor || !newRemark.trim() || !remarker.trim()) return;

  try {
    const res = await fetch(`${backendUrl}/contractors/${contractor.contractorId}/remarks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newRemark, remarker }),
    });

    if (!res.ok) throw new Error('Failed to add remark');
    const data = await res.json();

    const updatedRemarks = data.remarks;
    const updatedContractors = [...contractors];
    updatedContractors[contractorIndex].remarks = updatedRemarks;

    // ✅ Update state for continued interaction
    setContractors(updatedContractors);
    setSelectedRemarks(updatedRemarks);
    setNewRemark('');
    setRemarker('');
    closeRemarksDialog();

    if (onRefetch) onRefetch();
  } catch (err) {
    alert(err.message);
  }
};

const handleSearchClick = () => {
  setStartDate(dateRange[0]);
  setEndDate(dateRange[1]);
  setPage(0);
  fetchContractors();
};



const handleDeleteRemark = async (index) => {
  const contractorIndex = contractors.findIndex(c => c.fullName === selectedContractorName);
  const contractor = contractors[contractorIndex];
  if (!contractor) return;

  if (!window.confirm('Are you sure you want to delete this remark?')) return;

  try {
    const res = await fetch(`${backendUrl}/contractors/${contractor.contractorId}/remarks/${index}`, {
      method: 'DELETE',
    });

    if (!res.ok) throw new Error('Failed to delete remark');

    const updated = selectedRemarks.filter((_, i) => i !== index);
    setSelectedRemarks(updated);

    // 🔁 Update main contractor table
    const updatedContractors = [...contractors];
    updatedContractors[contractorIndex].remarks = updated;
    setContractors(updatedContractors);

    // 🔁 Optionally trigger external fetch
    if (onRefetch) onRefetch();

  } catch (err) {
    alert(err.message);
  }
};




const openRemarksDialog = (contractor) => {
  setSelectedRemarks(contractor.remarks || []);
  setSelectedContractorName(contractor.fullName);
  setRemarker(getLoggedInUserCode());// 🔧 Reset remarker to default
  setNewRemark('');   // 🔧 Reset new remark
  setEditing(false);  // 🔧 Cancel edit
  setEditedRemark('');
  setCurrentEditIndex(null);
  setDialogOpen(true);
};


const closeRemarksDialog = () => {
  setDialogOpen(false);
  setSelectedRemarks([]);
  setNewRemark('');    // 🔧 Clean up
  setRemarker(getLoggedInUserCode());  // 🔧 Restore default
  setEditing(false);
  setEditedRemark('');
  setCurrentEditIndex(null);
};


const downloadContractorsCSV = async () => {
  try {
    // Fetch all contractors ignoring pagination
    
const url = `${backendUrl}/contractors/all-data`;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Error: ${response.status}`);
const allContractors = await response.json();


    if (!allContractors || allContractors.length === 0) return;

    // Build CSV header
    const baseHeaders = ['Full Name', 'Phone Number', 'Stage', 'Vehicle'];
    const maxRemarks = Math.max(...allContractors.map(c => c.remarks?.length || 0));
    const remarkHeaders = Array.from({ length: maxRemarks }, (_, i) => `Remark${i + 1}`);
    const headers = [...baseHeaders, ...remarkHeaders];

    // Build CSV rows
    const rows = allContractors.map(c => {
      const remarks = c.remarks?.map(r => `${r.text} (${r.remarker})`) || [];
      while (remarks.length < maxRemarks) remarks.push('');
      return [
        c.fullName,
        c.phoneNumber,
        c.stage,
        c.vehicle || '',
        ...remarks
      ];
    });

    // Convert to CSV string
    const csvContent = [
      headers.join(';'),
      ...rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
    ].join('\n');

    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'contractors.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error('Failed to download CSV:', err);
  }
};

  if (error) return <Typography color="error">Failed to load contractors: {error}</Typography>;

  return (
  <>
 <SysNavigation/>
      <TableContainer component={Paper} sx={{ maxWidth: '95%', margin: 'auto', mt: 7, minHeigt: 400 }}>
  {isAdmin  &&       <Typography variant="h6" sx={{ my: 2, textAlign: 'center' }}>
        </Typography>}
{!isAdmin &&<Typography variant="h6" sx={{ my: 2, textAlign: 'center' }}>
          Contractors List
        </Typography>}
 <Box
    component="div"
    sx={{
      display: 'flex',
      flexDirection: { xs: 'column', sm: 'row' }, // vertical on xs, horizontal on sm+
      gap: { xs: 2, sm: 1.5 },                    // bigger gap vertically, smaller horizontally
      mb: 2,
      alignItems: { xs: 'stretch', sm: 'center' }, // stretch inputs full width on mobile, center align on desktop
      justifyContent: { xs: 'center', sm: 'flex-start' },
      px: { xs: 1, sm: 0 },
    }}
  >
    <Autocomplete
      options={stageOptions}
      value={stageFilter || 'All'}
      onChange={handleStageChange}
      disableClearable
      clearOnBlur={false}
      sx={{
        minWidth: { xs: '100%', sm: '160px' },  // full width on mobile, fixed on desktop
        flexGrow: 0,
        maxWidth: { xs: '100%', sm: 'auto' },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Filter by Stage"
          size="small"
          variant="outlined"
          inputProps={{
            ...params.inputProps,
            autoComplete: 'off',
          }}
        />
      )}
    />

    {(isAdmin || isOfficial) &&(
      <Autocomplete
        options={partnershipTermOptions}
        value={partnershipTermFilter || 'All'}
        onChange={handlePartnershipTermChange}
        disableClearable
        clearOnBlur={false}
        sx={{
          minWidth: { xs: '100%', sm: '180px' },
          flexGrow: 0,
          maxWidth: { xs: '100%', sm: 'auto' },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Filter by Partnership Term"
            size="small"
            variant="outlined"
            inputProps={{
              ...params.inputProps,
              autoComplete: 'off',
            }}
          />
        )}
      />
    )}
<Autocomplete
  options={remarksOptions}
  value={remarksFilter || 'All'}
  onChange={handleRemarksChange}
  disableClearable
  clearOnBlur={false}
  sx={{
    minWidth: { xs: '100%', sm: '180px' },
    flexGrow: 0,
    maxWidth: { xs: '100%', sm: 'auto' },
  }}
  renderInput={(params) => (
    <TextField
      {...params}
      label="Filter by Remarks"
      size="small"
      variant="outlined"
      inputProps={{
        ...params.inputProps,
        autoComplete: 'off',
      }}
    />
  )}
/>
 <Autocomplete
    options={fixedOptions}
    value={remarksText || ''}
    onChange={(e, value) => setRemarksText(value || '')}
    disableClearable
    clearOnBlur={false}
    sx={{ minWidth: { xs: '100%', sm: '220px' } }}
    renderInput={(params) => (
      <TextField
        {...params}
        label="Select Specific Remark"
        size="small"
        variant="outlined"
        inputProps={{ ...params.inputProps, autoComplete: 'off' }}
      />
    )}
  />
    <Button
      variant="outlined"
      size="small"
      sx={{
        flexShrink: 0,
        whiteSpace: 'nowrap',
        mt: { xs: 2, sm: 0 },  // vertical margin to separate button from inputs on mobile
        width: { xs: '100%', sm: 'auto' }, // full width button on mobile for easier tap
      }}
      onClick={() => {
        setDateSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        setPage(0);
      }}
    >
      Sort Date: {dateSortOrder === 'asc' ? 'Oldest First' : 'Newest First'}
    </Button>

    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' }, // stack date pickers vertically on mobile
          gap: { xs: 2, sm: 1 },
          alignItems: 'center',
          flexGrow: 0,
          maxWidth: { xs: '100%', sm: 'auto' },
          mt: { xs: 2, sm: 0 },
          width: '100%',
        }}
      >
        <DatePicker
          label="Start Date"
          value={startDate}
          onChange={setStartDate}
          renderInput={(params) => <TextField {...params} size="small" fullWidth />}
          maxDate={endDate || undefined}
        />

        <DatePicker
          label="End Date"
          value={endDate}
          onChange={setEndDate}
          renderInput={(params) => <TextField {...params} size="small" fullWidth />}
          minDate={startDate || undefined}
        />

        <Button
          variant="outlined"
          size="small"
          onClick={() => {
            setStartDate(null);
            setEndDate(null);
            setPage(0);
            setRemarksText("")
          }}
          sx={{
            flexShrink: 0,
            mt: { xs: 2, sm: 0 },
            width: { xs: '100%', sm: 'auto' }, // full width clear button on mobile
          }}
        >
          Clear Filters
        </Button>
        <Button
      variant="outlined"
      size="small"
      onClick={() => {
        localStorage.clear();
        router.push("/login");
      }}
      sx={{
        flexShrink: 0,
        mt: { xs: 2, sm: 0 },
        width: { xs: "100%", sm: "auto" }, // full width clear button on mobile
      }}
    >
      Logout
    </Button>
      </Box>
    </LocalizationProvider>
  </Box>


<TextField
  label="Search"
  variant="outlined"
  value={searchInput}
  onChange={(e) => {
    const value = e.target.value;
    setSearchInput(value);

    // If cleared, reset table to full data
    if (value === '') {
      setPage(0);
      setSearchText(''); // triggers full table fetch
    }
  }}
  onKeyDown={(e) => {
    if (e.key === 'Enter') {
      setPage(0); 
      setSearchText(searchInput); // triggers fetch
    }
  }}
  fullWidth
/>


{isAdmin && <Button variant="contained" onClick={downloadContractorsCSV} sx={{ mb: 2 }}>
  Download CSV
</Button>}


        <Table aria-label="contractors table" size="small">
<TableHead>
  <TableRow>
    <TableCell>Full Name</TableCell>
    <TableCell>Phone Number</TableCell>
    <TableCell>Stage</TableCell>
    {!isMobile && <TableCell>Vehicle</TableCell>}
    <TableCell>Latest Remark</TableCell>
    {!isMobile && <TableCell>All Remarks</TableCell>}
  </TableRow>
</TableHead>

<TableBody sx={{ minHeight: 320 }}>
  {loading
    ? Array.from(new Array(rowsPerPage)).map((_, idx) => (
        <TableRow key={idx}>
          <TableCell><Skeleton variant="text" /></TableCell>
          <TableCell><Skeleton variant="text" /></TableCell>
          <TableCell><Skeleton variant="text" /></TableCell>
          {!isMobile && <TableCell><Skeleton variant="text" /></TableCell>}
          <TableCell><Skeleton variant="text" /></TableCell>
          {!isMobile && <TableCell><Skeleton variant="text" /></TableCell>}
        </TableRow>
      ))
    :contractors.map((contractor) => {
    const latestRemarkObj = contractor.remarks?.[contractor.remarks.length - 1];
    const latestRemark = latestRemarkObj
      ? `${latestRemarkObj.text} (${latestRemarkObj.remarker})`
      : '—';

    return (
      <TableRow key={contractor.contractorId}>
        <TableCell>{contractor.fullName}</TableCell>
<TableCell>
  <a
    href={`tel:${contractor.phoneNumber}`}
    style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
  >
    📞 {contractor.phoneNumber.replace('+977', '')}
  </a>
</TableCell>
        <TableCell>{contractor.stage}</TableCell>
        {!isMobile && <TableCell>{contractor.vehicle}</TableCell>}

        {/* Make latest remark cell clickable on mobile */}
        <TableCell
          onClick={isMobile ? () => openRemarksDialog(contractor) : undefined}
          sx={{ cursor: isMobile ? 'pointer' : 'default' }}
        >
          {latestRemark}
        </TableCell>

        {/* Only show "All Remarks" column on desktop */}
        {!isMobile && (
          <TableCell>
            <IconButton onClick={() => openRemarksDialog(contractor)}>
              <InfoIcon />
            </IconButton>
          </TableCell>
        )}
      </TableRow>
    );
  })}
</TableBody>

        </Table>
<TablePagination
  rowsPerPageOptions={[5, 10, 25, 50, 100]}
  component="div"
  count={totalContractors}
  rowsPerPage={rowsPerPage}
  page={page}
  onPageChange={(event, newPage) => setPage(newPage)}
  onRowsPerPageChange={(event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }}
/>



      </TableContainer>

      {/* Remarks Dialog */}
<Dialog open={dialogOpen} onClose={closeRemarksDialog} fullScreen={isMobile} maxWidth="sm" fullWidth>
  <DialogTitle
    sx={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      px: 2,
      py: 1.5,
      fontWeight: 'bold',
      fontSize: '1.2rem',
    }}
  >
    Remarks - {selectedContractorName}
    <IconButton onClick={closeRemarksDialog}>
      <CloseIcon />
    </IconButton>
  </DialogTitle>

  <DialogContent sx={{ px: isMobile ? 2 : 4 }}>
    {selectedRemarks.length > 0 ? (
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 'bold' }}>SN</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Remark</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>By</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {selectedRemarks.map((remark, index) => {
            const isLast = index === selectedRemarks.length - 1;
            const remarkText = typeof remark === 'string' ? remark : remark.text;
            const remarker = typeof remark === 'string' ? '-' : remark.remarker ?? '-';
            const timestamp = typeof remark === 'string' ? null : remark.timestamp;
            const formattedDate = timestamp
              ? format(new Date(timestamp), 'do MMM') // e.g. 4th Aug
              : '-';

            return (
              <TableRow key={index}>
                <TableCell>{index + 1}</TableCell>

                <TableCell sx={{ width: '100%' }}>
                  {isLast && editing ? (
                    <TextField
                      value={editedRemark}
                      onChange={(e) => setEditedRemark(e.target.value)}
                      fullWidth
                      size="small"
                      variant="outlined"
                    />
                  ) : (
                    remarkText
                  )}
                </TableCell>

                <TableCell>{remarker}</TableCell>
                <TableCell>{formattedDate}</TableCell>

<TableCell>
  {isLast && (
    <Stack direction="column" spacing={1} alignItems="center">
      {editing ? (
        <>
          <IconButton onClick={() => handleUpdateRemark(index)} size="small">
            <CheckCircleOutline fontSize="small" />
          </IconButton>
          <IconButton onClick={() => setEditing(false)} size="small">
            <CancelOutlined fontSize="small" />
          </IconButton>
        </>
      ) : (
        <>
          <IconButton onClick={() => startEditing(index, remark)} size="small">
            <EditOutlined fontSize="small" />
          </IconButton>
          <IconButton onClick={() => handleDeleteRemark(index)} size="small">
            <DeleteOutline fontSize="small" color="error" />
          </IconButton>
        </>
      )}
    </Stack>
  )}
</TableCell>

              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    ) : (
      <Typography sx={{ my: 2, textAlign: 'center' }}>No remarks available.</Typography>
    )}

    {/* New Remark Field */}
    <Autocomplete
      freeSolo
      options={fixedOptions}
      value={newRemark}
      onChange={(event, newValue) => {
        if (typeof newValue === 'string' || newValue === null) {
          setNewRemark(newValue ?? '');
        }
      }}
      onInputChange={(event, newInputValue, reason) => {
        if (reason === 'input') {
          setNewRemark(newInputValue);
        }
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="New Remark"
          fullWidth
          sx={{ mt: 3 }}
          variant="outlined"
          size="small"
        />
      )}
    />

    <Button
      variant="contained"
      fullWidth={isMobile}
      onClick={handleAddRemark}
      sx={{ mt: 2 }}
    >
      Add Remark
    </Button>
  </DialogContent>
</Dialog>

    </>
  );
}
