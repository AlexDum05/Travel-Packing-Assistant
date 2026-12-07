import { Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box textAlign="center" mt={5}>
      <Typography variant="h4" gutterBottom>
        Excursiile Tale
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Momentan nu ai nicio excursie planificată. (Aici vom adăuga starea de "empty" și lista excursiilor)
      </Typography>
      <Button variant="contained" color="primary" onClick={() => navigate('/create')}>
        Planifică o excursie
      </Button>
    </Box>
  );
}