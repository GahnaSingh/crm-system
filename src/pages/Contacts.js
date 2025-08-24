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

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [errors, setErrors] = useState({ firstName: false, email: false });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "contacts"), snap => {
      setContacts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  // Simple validation
  const validateForm = () => {
    const newErrors = {
      firstName: form.firstName.trim() === "",
      email: form.email.trim() === ""
    };
    setErrors(newErrors);
    return !newErrors.firstName && !newErrors.email;
  };

  const addContact = async () => {
    if (!validateForm()) return; // prevent if invalid
    await addDoc(collection(db, "contacts"), form);
    setForm({ firstName: "", lastName: "", email: "" });
    setErrors({ firstName: false, email: false });
  };

  const deleteContact = async id => {
    await deleteDoc(doc(db, "contacts", id));
  };

  return (
    <Box sx={{ bgcolor: "#f5f7fa", minHeight: "100vh", py: 6 }}>
      <Container>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: "#212960" }}>
          Contacts
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <TextField
            label="First Name"
            value={form.firstName}
            onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
            sx={{ flex: 1 }}
            error={errors.firstName}
            helperText={errors.firstName ? "First Name is required" : ""}
            required
          />
          <TextField
            label="Last Name"
            value={form.lastName}
            onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
            sx={{ flex: 1 }}
          />
          <TextField
            label="Email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            sx={{ flex: 2 }}
            error={errors.email}
            helperText={errors.email ? "Email is required" : ""}
            required
          />
          <Button
            variant="contained"
            onClick={addContact}
            startIcon={<PersonAdd />}
            sx={{ bgcolor: "#212960", color: "#fff", fontWeight: "bold" }}
          >
            Add Contact
          </Button>
        </Box>

        <Grid container spacing={3}>
          {contacts.map(({ id, firstName, lastName, email }) => (
            <Grid item xs={12} md={6} lg={4} key={id}>
              <Card sx={{ bgcolor: "#fff", borderRadius: 3 }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar sx={{ bgcolor: "#212960", color: "#fff", mr: 2 }}>
                      {firstName[0]}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6">{firstName} {lastName}</Typography>
                      <Typography variant="body2" color="#212960">{email}</Typography>
                    </Box>
                    <IconButton
                      onClick={() => deleteContact(id)}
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
