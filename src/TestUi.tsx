import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

export function TestUi() {
  return (
    <Box sx={{ '& button': { m: 1 } }}>
      {/* Tombol Variasi Standar */}
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>

      {/* Icon Button dengan berbagai ukuran */}
      <IconButton aria-label="delete" size="small">
        <DeleteIcon fontSize="inherit" />
      </IconButton>

      <IconButton aria-label="delete" size="small">
        <DeleteIcon fontSize="small" />
      </IconButton>

      <IconButton aria-label="delete" size="large">
        <DeleteIcon />
      </IconButton>

      <IconButton aria-label="delete" size="large">
        <DeleteIcon fontSize="inherit" />
      </IconButton>
    </Box>
  );
}