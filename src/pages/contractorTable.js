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
import { LocalizationProvider, DatePicker } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';


export default function Contractors({  onRefetch }) {
    const theme = useTheme();
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [selectedRemarks, setSelectedRemarks] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedContractorName, setSelectedContractorName] = useState('');
const [editing, setEditing] = useState(false);
const [editedRemark, setEditedRemark] = useState('');
const [currentEditIndex, setCurrentEditIndex] = useState(null);
const [newRemark, setNewRemark] = useState('');
const [searchInput, setSearchInput] = useState('');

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
];
const [page, setPage] = useState(0);
const [rowsPerPage, setRowsPerPage] = useState(10);
const [totalContractors, setTotalContractors] = useState(0);
const [searchText, setSearchText] = useState('');
const users = [
  { name: 'Bishal', code: 'Bishal 002', password: '002Bishal@321' },
  { name: 'Sushil', code: 'Sushil 001', password: 'Sushil001123@' },
  { name: 'Admin', code: 'admin', password: 'adminpass' },
];
const [loggedIn, setLoggedIn] = useState(false);
const [loginData, setLoginData] = useState({ code: '', password: '' });
const [loginError, setLoginError] = useState('');
const [loggedInUser, setLoggedInUser] = useState(null);
const [startDate, setStartDate] = useState(null); // Date | null
const [endDate, setEndDate] = useState(null);     // Date | null

useEffect(() => {
  fetchContractors();
}, [page, rowsPerPage, searchText, startDate, endDate]);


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

    // Format dates to yyyy-MM-dd (ISO without time)
    const startDateStr = startDate ? startDate.toISOString().split('T')[0] : '';
    const endDateStr = endDate ? endDate.toISOString().split('T')[0] : '';

    let url = `${backendUrl}/contractors/all?page=${page + 1}&limit=${rowsPerPage}&search=${encodeURIComponent(searchText)}&code=${code}`;

    if (startDateStr) url += `&startDate=${startDateStr}`;
    if (endDateStr) url += `&endDate=${endDateStr}`;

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
if (!loggedIn) {
  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="100vh" gap={2}>
      <Typography variant="h5">Login</Typography>
      <TextField
        label="User Code"
        value={loginData.code}
        onChange={(e) => setLoginData({ ...loginData, code: e.target.value })}
      />
      <TextField
        label="Password"
        type="password"
        value={loginData.password}
        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
      />
      <Button
        variant="contained"
 onClick={() => {
  const user = users.find(
    (u) => u.code === loginData.code && u.password === loginData.password
  );
  if (user) {
    setLoggedIn(true);
    setLoginError('');
    localStorage.setItem('loggedInUser', JSON.stringify(user)); // ✅ Save user
    window.location.reload();

  } else {
    setLoginError('Invalid code or password');
  }
}}

      >
        Login
      </Button>
      {loginError && <Typography color="error">{loginError}</Typography>}
    </Box>
  );
}



  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
  if (error) return <Typography color="error">Failed to load contractors: {error}</Typography>;

  return (
  <>
      <TableContainer component={Paper} sx={{ maxWidth: '95%', margin: 'auto', mt: 4 }}>
        <Typography variant="h6" sx={{ my: 2, textAlign: 'center' }}>
          Contractors List
        </Typography>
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


<LocalizationProvider dateAdapter={AdapterDateFns}>
  <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
    <DatePicker
      label="Start Date"
      value={startDate}
      onChange={(newValue) => {
        setStartDate(newValue);
        setPage(0); // Reset pagination on filter change
      }}
      renderInput={(params) => <TextField {...params} size="small" />}
      maxDate={endDate || undefined}
      clearable
    />
    <DatePicker
      label="End Date"
      value={endDate}
      onChange={(newValue) => {
        setEndDate(newValue);
        setPage(0);
      }}
      renderInput={(params) => <TextField {...params} size="small" />}
      minDate={startDate || undefined}
      clearable
    />
    <Button
      variant="outlined"
      onClick={() => {
        setStartDate(null);
        setEndDate(null);
        setPage(0);
      }}
    >
      Clear Dates
    </Button>
  </Box>
</LocalizationProvider>


        <Table aria-label="contractors table" size="small">
<TableHead>
  <TableRow>
    <TableCell>Full Name</TableCell>
    <TableCell>Phone Number</TableCell>
    <TableCell>Stage</TableCell>
    {!isMobile && <TableCell>Status</TableCell>}
    <TableCell>Latest Remark</TableCell>
    {!isMobile && <TableCell>All Remarks</TableCell>}
  </TableRow>
</TableHead>

  <TableBody>
{contractors.map((contractor) => {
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
        {!isMobile && <TableCell>{contractor.status}</TableCell>}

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
