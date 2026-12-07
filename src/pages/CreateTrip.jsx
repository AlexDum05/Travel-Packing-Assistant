import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography, Box, TextField, Button, MenuItem, Paper, Stack } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { TripContext } from '../context/TripContext';
import starterItems from '../data/starterItems.json';

export default function CreateTrip() {
  const { dispatch } = useContext(TripContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    type: 'Leisure',
    notes: ''
  });

  // Stare nouă pentru a controla vizualizarea datei (text gol vs calendar)
  const [dateInputType, setDateInputType] = useState('text');

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'destination') {
      const regex = /^[a-zA-Z\s]*$/;
      if (!regex.test(value)) return;
    }

    if (name === 'startDate') {
      const year = value.split('-')[0];
      if (year && year.length > 4) return; 
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.destination.trim() === '') return;
    
    if (formData.startDate < today) {
      alert("Te rugăm să selectezi o dată începând de azi.");
      return;
    }

    const initialList = [
      ...starterItems.General,
      ...(starterItems[formData.type] || [])
    ];

    const newTrip = {
      id: uuidv4(),
      ...formData,
      items: initialList
    };

    dispatch({ type: 'ADD_TRIP', payload: newTrip });
    navigate('/');
  };

  return (
    <Box sx={{ maxWidth: 'sm', mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>Planifică o nouă excursie</Typography>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            required
            label="Destinație (Doar litere)"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            margin="normal"
            helperText="Ex: Paris, Roma, Maldive"
          />
          <TextField
            fullWidth
            required
            label="Data de început"
            name="startDate"
            // Trucul aici: e text la început, devine 'date' când dai click
            type={dateInputType}
            onFocus={() => setDateInputType('date')}
            onBlur={() => {
              if (!formData.startDate) setDateInputType('text');
            }}
            placeholder="dd/mm/yyyy"
            inputProps={{ 
              min: today, 
              max: "9999-12-31" 
            }} 
            slotProps={{ inputLabel: { shrink: true } }}
            value={formData.startDate}
            onChange={handleChange}
            margin="normal"
          />
          <TextField
            fullWidth
            select
            label="Tip Excursie"
            name="type"
            value={formData.type}
            onChange={handleChange}
            margin="normal"
          >
            <MenuItem value="Leisure">Leisure (Timp liber)</MenuItem>
            <MenuItem value="Business">Business (Afaceri)</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Note adiționale (Opțional)"
            name="notes"
            multiline
            rows={3}
            value={formData.notes}
            onChange={handleChange}
            margin="normal"
          />
          
          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button 
              variant="outlined" 
              color="inherit" 
              fullWidth 
              onClick={() => navigate('/')}
            >
              Anulează
            </Button>
            <Button 
              type="submit" 
              variant="contained" 
              color="primary" 
              fullWidth
            >
              Salvează Excursia
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}