import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import {
  Container, Typography, TextField, Button, Grid, Card, CardContent, Avatar, Box, IconButton
} from "@mui/material";
import { Delete, Business } from "@mui/icons-material";

export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({ name: "", industry: "", location: "" });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "accounts"), snap => {
      setAccounts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const addAccount = async () => {
    if (!form.name) return;
    await addDoc(collection(db, "accounts"), form);
    setForm({ name: "", industry: "", location: "" });
  };

  const deleteAccount = async id => {
    await deleteDoc(doc(db, "accounts", id));
  };

  return (
    <Box sx={{ bgcolor: "#f5f7fa", minHeight: "100vh", py: 6 }}>
      <Container>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: "#212960" }}>
          Accounts
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <TextField
            label="Account Name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            sx={{ flex: 2 }}
          />
          <TextField
            label="Industry"
            value={form.industry}
            onChange={e => setForm(f => ({ ...f, industry: e.target.value }))}
            sx={{ flex: 1 }}
          />
          <TextField
            label="Location"
            value={form.location}
            onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
            sx={{ flex: 1 }}
          />
          <Button
            variant="contained"
            onClick={addAccount}
            startIcon={<Business />}
            sx={{ bgcolor: "#212960", color: "#fff", fontWeight: "bold" }}
          >
            Add Account
          </Button>
        </Box>

        <Grid container spacing={3}>
          {accounts.map(({ id, name, industry, location }) => (
            <Grid item xs={12} md={6} lg={4} key={id}>
              <Card sx={{ bgcolor: "#fff", borderRadius: 3 }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar sx={{ bgcolor: "#212960", color: "#fff", mr: 2 }}>
                      {name[0]}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6">{name}</Typography>
                      <Typography variant="body2" color="#212960">{industry}</Typography>
                      <Typography variant="body2" color="#212960">{location}</Typography>
                    </Box>
                    <IconButton
                      onClick={() => deleteAccount(id)}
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
