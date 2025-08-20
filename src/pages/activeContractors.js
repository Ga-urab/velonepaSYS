import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Typography, Box, Skeleton
} from '@mui/material';

import { SysNavigation } from '../components/sysNavigation';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function ActiveContractorsPage() {
  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchContractors = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${backendUrl}/actcontractors`);
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data = await res.json();
      setContractors(data);
    } catch (err) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContractors();
  }, []);

  const displayValue = (val) => (val === null || val === undefined || val === '' ? '-' : val);

  return (
    <>
      <SysNavigation />
      <Box sx={{ maxWidth: '95%', margin: 'auto', mt: 8, mb: 2 }}>
        <Typography variant="h5" gutterBottom>
          Active Contractors
        </Typography>
      </Box>

      {error && (
        <Typography color="error" sx={{ textAlign: 'center', mb: 2 }}>
          {error}
        </Typography>
      )}

      <TableContainer component={Paper} sx={{ maxWidth: '95%', margin: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Full Name</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Manager</TableCell>
              <TableCell>Vehicle</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? Array.from(new Array(10)).map((_, idx) => (
                  <TableRow key={idx}>
                    {Array.from(new Array(6)).map((__, i) => (
                      <TableCell key={i}>
                        <Skeleton variant="text" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : contractors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No active contractors found.
                  </TableCell>
                </TableRow>
              ) : (
                contractors.map((c, idx) => (
                  <TableRow key={c._id || idx}>
                    <TableCell>{displayValue(c._id)}</TableCell>
                    <TableCell>{displayValue(c.fullName)}</TableCell>
                    <TableCell>{displayValue(c.phoneNumber)}</TableCell>
                    <TableCell>{displayValue(c.status)}</TableCell>
                    <TableCell>{displayValue(c.managerInCharge)}</TableCell>
                    <TableCell>{displayValue(c.vehicle)}</TableCell>
                  </TableRow>
                ))
              )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
