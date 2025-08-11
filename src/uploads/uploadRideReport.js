import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

export default function UploadRideReportCSV({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL; // your backend base URL

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setMessage('');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`${backendUrl}/ridereport/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage('Upload successful');
        if (onUploadSuccess) onUploadSuccess();
      } else {
        setMessage(data.message || 'Upload failed');
      }
    } catch (error) {
      setMessage('Error uploading file');
    }

    setUploading(false);
  };

  return (
    <Card variant="outlined" sx={{ mt: 4 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Upload Ride Report CSV</Typography>
        </Box>

        <Box mt={2}>
          <Button
            variant="contained"
            component="label"
            startIcon={<UploadFileIcon />}
            disabled={uploading}
          >
            Choose File
            <input
              hidden
              type="file"
              accept=".csv"
              onChange={handleFileChange}
            />
          </Button>
        </Box>

        {file && (
          <Alert severity="info" sx={{ mt: 2 }}>
            Selected: {file.name}
          </Alert>
        )}

        <Box mt={2}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleUpload}
            disabled={uploading || !file}
          >
            {uploading ? <CircularProgress size={24} color="inherit" /> : 'Upload'}
          </Button>
        </Box>

        {message && (
          <Alert
            severity={message.includes('successful') ? 'success' : 'error'}
            sx={{ mt: 2 }}
          >
            {message}
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
