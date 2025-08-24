import React from "react";
import { Box, Grid, Card, CardContent, Typography, IconButton } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import SearchIcon from "@mui/icons-material/Search";

const blueMain = "#212960"; // sidebar blue color
const lightPurple = "#c3b7fa";

const leadsData = [
  { name: "Week 1", value: 18 },
  { name: "Week 2", value: 25 },
  { name: "Week 3", value: 13 },
];

const oppData = [
  { name: "A", value: 9 },
  { name: "B", value: 5 },
  { name: "C", value: 13 },
];

const pieData = [
  { name: "Priority 1", value: 40 },
  { name: "Priority 2", value: 24 },
  { name: "Priority 3", value: 36 },
];

export default function HomeDashboard() {
  return (
    <Box sx={{ width: "100%", px: 3, pt: 5, pb: 6 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700, color: blueMain }}>
        Welcome, Piyush 
      </Typography>

      <Grid container spacing={5}>
        {/* Card 1 */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 280, p: 3 ,width: 700}}>
            <Typography variant="h6" sx={{ mb: 3, color: blueMain }}>
              All New Leads
            </Typography>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={leadsData}>
                <XAxis dataKey="name" tick={{ fill: blueMain }} />
                <YAxis tick={{ fill: blueMain }} />
                <Bar dataKey="value" fill={blueMain} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        {/* Card 2 */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 280, p: 3 ,width: 260}}>
            <Typography variant="h6" sx={{ mb: 3, color: blueMain }}>
              All Opportunities
            </Typography>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={oppData}>
                <XAxis dataKey="name" tick={{ fill: blueMain }} />
                <YAxis tick={{ fill: blueMain }} />
                <Bar dataKey="value" fill={lightPurple} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>


        {/* Card 3 */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 280, p: 3 }}>
            <Typography variant="h6" sx={{ mb: 3, color: blueMain }}>
              My Contacts
            </Typography>
            <Box sx={{ fontSize: 16, color: blueMain }}>
              <div>First Name &nbsp;|&nbsp; Last Name &nbsp;|&nbsp; Email</div>
              <div>Richard &nbsp;|&nbsp; Hemenez &nbsp;|&nbsp; richard@email.com</div>
            </Box>
          </Card>
        </Grid>

        {/* Card 4 */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 280, p: 3 ,width: 260}}>
            <Typography variant="h6" sx={{ mb: 3, color: blueMain }}>
              Recent Records
            </Typography>
            <Box sx={{ color: blueMain }}>
              <div>Email</div>
              <div>Marketing Email</div>
              <div>Service Dashboard</div>
            </Box>
          </Card>
        </Grid>

        {/* Card 5 */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 280, p: 3 ,width: 600}}>
            <Typography variant="h6" sx={{ mb: 3, color: blueMain }}>
              All New Cases by Priority
            </Typography>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  dataKey="value"
                  fill={lightPurple}
                  label={{ fill: blueMain }}
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={[blueMain, lightPurple, "#f3c93b"][index]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        {/* Card 6 */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 280, p: 3 ,width: 260}}>
            <Typography variant="h6" sx={{ mb: 3, color: blueMain }}>
              My Open Cases
            </Typography>
            <Typography sx={{ fontWeight: "bold", color: blueMain }}>
              Open Cases: 4
            </Typography>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
