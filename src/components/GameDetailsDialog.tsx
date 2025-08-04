import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Grid
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { Game } from '../data/games';
import { GameStatus } from '../types/GameStatusEnum';

type GameDetailsDialogProps = {
  game: Game;
  open: boolean;
  onClose: () => void;
};

export default function GameDetailsDialog({ game, open, onClose }: GameDetailsDialogProps) {
  const handleRentGame = () => {
    alert('Funcionalidade de locação será implementada em breve!');
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5">
            {game.title}
          </Typography>
          <Button
            onClick={onClose}
            startIcon={<CloseIcon />}
            color="inherit"
          >
            Fechar
          </Button>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <img 
              src={game.image} 
              alt={game.title}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '8px',
                objectFit: 'cover'
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" gutterBottom>
                Detalhes do Jogo
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" color="textSecondary">
                  Console:
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {game.console}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" color="textSecondary">
                  Status:
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {game.status === GameStatus.DISPONIVEL ? 'Disponível' :
                   game.status === GameStatus.LOCADO ? 'Locado' : 'Futuro Lançamento'}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" color="textSecondary">
                  ID do Jogo:
                </Typography>
                <Typography variant="body1">
                  {game.id}
                </Typography>
              </Box>

              <Box>
                <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                  Descrição:
                </Typography>
                <Typography variant="body1">
                  {game.status === GameStatus.DISPONIVEL 
                    ? 'Este jogo está disponível para locação. Entre em contato conosco para reservar!'
                    : game.status === GameStatus.LOCADO
                    ? 'Este jogo está atualmente locado. Verifique a disponibilidade em breve.'
                    : 'Este jogo será lançado em breve. Fique atento às novidades!'
                  }
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      
      <DialogActions sx={{ p: 3 }}>
        <Button 
          onClick={onClose}
          variant="outlined"
        >
          Fechar
        </Button>
        {game.status === GameStatus.DISPONIVEL && (
          <Button 
            variant="contained" 
            color="primary"
            onClick={handleRentGame}
          >
            Alugar Jogo
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
} 