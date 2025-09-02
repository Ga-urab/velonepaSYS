import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";

export default function QRUploadPage() {
  const [preview, setPreview] = useState(null);
  const [converted, setConverted] = useState(null);

  // Handle file input
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
      convertToWhite(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  // Convert QR (black → white)
  const convertToWhite = (src) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        // simple invert (black <-> white)
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        if (avg < 128) {
          // black pixel -> white
          data[i] = 255;
          data[i + 1] = 255;
          data[i + 2] = 255;
        } else {
          // white pixel -> black
          data[i] = 0;
          data[i + 1] = 0;
          data[i + 2] = 0;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setConverted(canvas.toDataURL("image/png"));
    };
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#111",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        p: 4,
      }}
    >
      <Typography variant="h4">QR Color Converter</Typography>

      <Button variant="contained" component="label">
        Upload QR Code
        <input type="file" accept="image/*" hidden onChange={handleUpload} />
      </Button>

      {preview && (
        <Box sx={{ display: "flex", gap: 4 }}>
          <Box>
            <Typography>Original</Typography>
            <img src={preview} alt="Original QR" width={200} />
          </Box>
          {converted && (
            <Box>
              <Typography>Converted</Typography>
              <img src={converted} alt="Converted QR" width={200} />
              <a href={converted} download="qr_white.png">
                <Button sx={{ mt: 2 }} variant="outlined" color="success">
                  Download Converted
                </Button>
              </a>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
