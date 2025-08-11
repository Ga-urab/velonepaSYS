import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
  Box,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
  Cell,
} from "recharts";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

const getPastelColors = (count) =>
  Array.from({ length: count }, () =>
    `hsl(${Math.floor(Math.random() * 360)}, 70%, 80%)`
  );

export default function TopContractorsRemarksPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(null); // Optional if your API returns total count
  const limit = 5;

  const fetchData = async (pageToFetch) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${backendUrl}/contractors/top-remarked-contractors?limit=${limit}&page=${pageToFetch}`
      );
      const json = await res.json();

      // If your API returns { data: [...], total: 100 } format, adapt here:
      // setData(json.data);
      // setTotalCount(json.total);

      setData(json);
      setPage(pageToFetch);
    } catch (error) {
      console.error("Failed to fetch contractors:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(1);
  }, []);

  const colors = getPastelColors(data.length);

  const hasPrevious = page > 1;
  // If you have total count, can calculate:
  // const hasNext = totalCount ? page * limit < totalCount : data.length === limit;
  // Without totalCount, disable "Next" only if received less than limit items:
  const hasNext = data.length === limit;

  return (
    <Card sx={{ minWidth: 800, minHeight: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Top Contractors by Number of Remarks
        </Typography>

        {loading ? (
          <Box
            sx={{
              height: 400,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress />
          </Box>
        ) : data.length === 0 ? (
          <Typography>No contractors found.</Typography>
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis
                dataKey="fullName"
                type="category"
                tick={{ width: 150, wordBreak: "break-word" }}
              />
              <Tooltip />
              <Bar dataKey="remarksCount" fill="#8884d8">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index]} />
                ))}
                <LabelList dataKey="remarksCount" position="right" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 3 }}>
          <Button
            variant="outlined"
            onClick={() => fetchData(page - 1)}
            disabled={!hasPrevious || loading}
          >
            Previous
          </Button>
          <Typography
            variant="body1"
            sx={{ display: "flex", alignItems: "center", px: 2 }}
          >
            Page {page}
          </Typography>
          <Button
            variant="outlined"
            onClick={() => fetchData(page + 1)}
            disabled={!hasNext || loading}
          >
            Next
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
