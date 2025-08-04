import React, { useState } from 'react';
import { 
  Card, 
  CardMedia, 
  CardContent, 
  Typography
} from '@mui/material';
import { Game } from '../data/games';
import GameDetailsDialog from './GameDetailsDialog';

type GameCardProps = {
  game: Game;
};

export default function GameCard({ game }: GameCardProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Card 
        sx={{ 
          cursor: 'pointer',
          transition: 'transform 0.2s ease-in-out',
          '&:hover': {
            transform: 'scale(1.02)',
            boxShadow: 3
          }
        }}
        onClick={handleOpen}
      >
        <CardMedia 
          component="img" 
          height="200" 
          image={game.image} 
          alt={game.title} 
        />
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {game.title}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {game.console}
          </Typography>
        </CardContent>
      </Card>

      <GameDetailsDialog 
        game={game}
        open={open}
        onClose={handleClose}
      />
    </>
  );
}