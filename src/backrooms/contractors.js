import React, { useEffect, useState } from 'react';
import {
  Table,Autocomplete, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Typography, CircularProgress, Dialog, DialogTitle, DialogContent, IconButton, TextField, Button
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

export default function Contractors({  onRefetch }) {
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
const [remarker, setRemarker] = useState('Iam');
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

const fixedOptions = [
  "Call not recieved",
  "Moved to Next Step",
  "Not Intrested anymore",
  "Will start soon"
];
  useEffect(() => {
    async function fetchContractors() {
      setLoading(true);
      try {
        const response = await fetch(`${backendUrl}/contractors/all`);
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }
        const data = await response.json();
        setContractors(data);
      } catch (err) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchContractors();
  }, []);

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


  useEffect(() => {
    async function fetchContractors() {
      setLoading(true);
      try {
        const response = await fetch(`${backendUrl}/contractors/all`);
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }
        const data = await response.json();
        setContractors(data);
      } catch (err) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchContractors();
  }, []);

const openRemarksDialog = (contractor) => {
  setSelectedRemarks(contractor.remarks || []);
  setSelectedContractorName(contractor.fullName);
  setRemarker('Iam'); // 🔧 Reset remarker to default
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
  setRemarker('Iam');  // 🔧 Restore default
  setEditing(false);
  setEditedRemark('');
  setCurrentEditIndex(null);
};


  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
  if (error) return <Typography color="error">Failed to load contractors: {error}</Typography>;

  return (
    <>
      <TableContainer component={Paper} sx={{ maxWidth: '95%', margin: 'auto', mt: 4 }}>
        <Typography variant="h5" sx={{ my: 2, textAlign: 'center' }}>
          Contractors List
        </Typography>
        <Table aria-label="contractors table" size="small">
          <TableHead>
            <TableRow>
              <TableCell>Contractor ID</TableCell>
              <TableCell>Full Name</TableCell>
              <TableCell>Phone Number</TableCell>
              <TableCell>Stage</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Latest Remark</TableCell>
              <TableCell>All Remarks</TableCell>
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
                  <TableCell>{contractor.contractorId}</TableCell>
                  <TableCell>{contractor.fullName}</TableCell>
                  <TableCell>{contractor.phoneNumber}</TableCell>
                  <TableCell>{contractor.stage}</TableCell>
                  <TableCell>{contractor.status}</TableCell>
<TableCell>
  {contractor.remarks?.[contractor.remarks.length - 1]?.text ?? "-"}{" "}
  ({contractor.remarks?.[contractor.remarks.length - 1]?.remarker ?? "-"})
</TableCell>

                  <TableCell>
                    <IconButton onClick={() => openRemarksDialog(contractor)}>
                      <InfoIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog to show all remarks */}
      <Dialog open={dialogOpen} onClose={closeRemarksDialog} fullWidth maxWidth="sm">
        <DialogTitle>Remarks - {selectedContractorName}</DialogTitle>
       <DialogContent>
  {selectedRemarks.length > 0 ? (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>Index</TableCell>
          <TableCell>Remark</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {selectedRemarks.map((remark, index) => {
          const isLast = index === selectedRemarks.length - 1;

          return (
            <TableRow key={index}>
              <TableCell>{index}</TableCell>
              <TableCell>
                {isLast && editing ? (
                  <input
                    type="text"
                    value={editedRemark}
                    onChange={(e) => setEditedRemark(e.target.value)}
                    style={{ width: '100%' }}
                  />
                ) : (
typeof remark === 'string'
  ? remark
  : `${remark.text} — (${remark.remarker}, ${new Date(remark.timestamp).toLocaleString()})`
                )}
              </TableCell>
              <TableCell>
                {isLast && (
                  <>
                    {editing ? (
                      <>
                        <button onClick={() => handleUpdateRemark(index)}>Save</button>
                        <button onClick={() => setEditing(false)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEditing(index, remark)}>Edit</button>
                        <button onClick={() => handleDeleteRemark(index)}>Delete</button>
                      </>
                    )}
                  </>
                )}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  ) : (
    <Typography>No remarks available.</Typography>
  )}
 <Autocomplete
      freeSolo
      options={fixedOptions}
      value={newRemark}
      onChange={(event, newValue) => {
        // newValue can be null or string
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
          sx={{ mt: 2 }}
        />
      )}
    />

<Button
  variant="contained"
  onClick={handleAddRemark}
  sx={{ mt: 1 }}
>
  Add Remark
</Button>

</DialogContent>

      </Dialog>
    </>
  );
}
