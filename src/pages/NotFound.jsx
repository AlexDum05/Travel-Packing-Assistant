import { Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Box sx={{ textAlign: 'center', mt: 10 }}>
      <Typography variant="h3" gutterBottom>
        404
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
        Pagina pe care o cauți nu a fost găsită.
      </Typography>
      <Button variant="outlined" onClick={() => navigate('/')}>
        Întoarce-te la pagina principală
      </Button>
    </Box>
  );
}