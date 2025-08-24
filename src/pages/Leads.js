import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Box,
  IconButton
} from "@mui/material";
import { Delete, PersonAdd } from "@mui/icons-material";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({ name: false, email: false });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "leads"), snap => {
      setLeads(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  // Simple validation
  const validateForm = () => {
    const newErrors = {
      name: form.name.trim() === "",
      email: form.email.trim() === ""
    };
    setErrors(newErrors);
    return !newErrors.name && !newErrors.email;
  };

  const addLead = async () => {
    if (!validateForm()) return;
    await addDoc(collection(db, "leads"), form);
    setForm({ name: "", email: "" });
    setErrors({ name: false, email: false });
  };

  const deleteLead = async id => {
    await deleteDoc(doc(db, "leads", id));
  };

  return (
    <Box sx={{ bgcolor: "#f5f7fa", minHeight: "100vh", py: 6 }}>
      <Container>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: "#212960" }}>
          Leads Dashboard
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <TextField
            label="Name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            sx={{ flex: 2 }}
            error={errors.name}
            helperText={errors.name ? "Name is required" : ""}
            required
          />
          <TextField
            label="Email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            sx={{ flex: 3 }}
            error={errors.email}
            helperText={errors.email ? "Email is required" : ""}
            required
          />
          <Button
            variant="contained"
            sx={{
              bgcolor: "#212960",
              color: "#fff",
              fontWeight: "bold",
              "&:hover": { bgcolor: "#181b44" }
            }}
            onClick={addLead}
            startIcon={<PersonAdd />}
          >
            Add Lead
          </Button>
        </Box>

        <Grid container spacing={3}>
          {leads.map(({ id, name, email }) => (
            <Grid item xs={12} md={6} lg={4} key={id}>
              <Card sx={{ bgcolor: "#fff", borderRadius: 3 }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar sx={{ bgcolor: "#212960", color: "#fff", mr: 2 }}>
                      {name[0]}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6">{name}</Typography>
                      <Typography variant="body2" color="#212960">
                        {email}
                      </Typography>
                    </Box>
                    <IconButton
                      onClick={() => deleteLead(id)}
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
