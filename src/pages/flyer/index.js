import { useRef, useState } from "react";

export default function FlyerGenerator() {
  const [qr, setQr] = useState(null);
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);
  const canvasRef = useRef(null);

  const generateFlyer = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Load flyer background
    const flyer = new Image();
    flyer.src = "/rawflyer.png"; // put your raw flyer in /public/flyers/rawfly.png
    flyer.onload = () => {
      canvas.width = flyer.width;
      canvas.height = flyer.height;
      ctx.drawImage(flyer, 0, 0);

      if (qr) {
        const qrImg = new Image();
        qrImg.src = URL.createObjectURL(qr);
        qrImg.onload = () => {
          // Make QR even bigger
          const qrSize = 1000; // larger size
          const qrX = (canvas.width - qrSize) / 2;
          const qrY = (canvas.height - qrSize) / 2 - 280; // push up

          ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

          // Place number to the right of QR, centered vertically
          ctx.fillStyle = "white";
          ctx.font = "bold 80px Arial";
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(number, qrX + qrSize + 30, qrY + qrSize / 2);

          // Save final flyer
          setResult(canvas.toDataURL("image/png"));
        };
      }
    };
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Flyer Generator</h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setQr(e.target.files[0])}
      />
      <input
        type="text"
        placeholder="Enter number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      <button onClick={generateFlyer}>Generate</button>

      <canvas ref={canvasRef} style={{ display: "none" }} />

      {result && (
        <div>
          <h3>Generated Flyer:</h3>
          <img src={result} alt="Flyer" style={{ width: 400 }} />
          <a href={result} download={`fly${number}.png`}>
            Download Flyer
          </a>
        </div>
      )}
    </div>
  );
}
