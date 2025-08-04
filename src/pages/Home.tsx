import React from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Grid,
  Drawer,
  Toolbar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack
} from '@mui/material';
import { games, Game } from '../data/games';
import { ConsoleType } from '../types/ConsoleTypeEnum';
import { GameStatus } from '../types/GameStatusEnum';
import GameCard from '../components/GameCard';
import { CheckCircle, Search, FilterList } from '@mui/icons-material';

export default function Home() {
  const [tabIndex, setTabIndex] = React.useState(0);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedConsole, setSelectedConsole] = React.useState<ConsoleType | 'todos'>('todos');
  const [selectedDisponibilidade, setSelectedDisponibilidade] = React.useState<GameStatus | 'todos'>('todos');

  const filteredGames = games.filter(game => {
    // Filtro por status (tabs existentes)
    const statusMatch =
      (tabIndex === 0 && game.status === GameStatus.DISPONIVEL) ||
      (tabIndex === 1 && game.status === GameStatus.LOCADO) ||
      (tabIndex === 2 && game.status === GameStatus.EM_BREVE);

    // Filtro por console
    const consoleMatch = selectedConsole === 'todos' || game.console === selectedConsole;

    // Filtro por título (busca)
    const titleMatch = game.title.toLowerCase().includes(searchTerm.toLowerCase());

    return statusMatch && consoleMatch && titleMatch;
  });

  const drawerWidth = 300;

  const getStatusLabel = (index: number) => {
    switch(index) {
      case 0: return 'Disponíveis';
      case 1: return 'Locados';
      case 2: return 'Futuros Lançamentos';
      default: return '';
    }
  };

  return (
    <Container>
      <Box sx={{ display: 'flex' }}>
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
          }}
        >
          <Toolbar />
          <Box sx={{ overflow: 'auto', p: 2 }}>
            {/* Filtros de Busca */}
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <FilterList />
              Filtros
            </Typography>

            {/* Campo de busca */}
            <TextField
              fullWidth
              label="Buscar por título"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />

            {/* Filtro por console */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Console</InputLabel>
              <Select
                value={selectedConsole}
                label="Console"
                onChange={(e) => setSelectedConsole(e.target.value as ConsoleType | 'todos')}
              >
                <MenuItem value="todos">Todos os Consoles</MenuItem>
                {Object.values(ConsoleType).map((console) => (
                  <MenuItem key={console} value={console}>
                    {console}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Filtro por disponibilidade */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Disponibilidade</InputLabel>
              <Select
                value={selectedDisponibilidade}
                label="Disponibilidade"
                onChange={(e) => setSelectedDisponibilidade(e.target.value as GameStatus | 'todos')}
              >
                <MenuItem value="todos">Todos os Status</MenuItem>
                {Object.values(GameStatus).map((status) => (
                  <MenuItem key={status} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <Divider sx={{ mb: 2 }} />

            {/* Status dos jogos */}
            <Typography variant="h6" gutterBottom>
              Status
            </Typography>

            <List>
              <ListItemButton
                onClick={() => setTabIndex(0)}
                selected={tabIndex === 0}
              >
                <ListItemText primary="Disponíveis" />
              </ListItemButton>
              <ListItemButton
                onClick={() => setTabIndex(1)}
                selected={tabIndex === 1}
              >
                <ListItemText primary="Locados" />
              </ListItemButton>
              <ListItemButton
                onClick={() => setTabIndex(2)}
                selected={tabIndex === 2}
              >
                <ListItemText primary="Futuros Lançamentos" />
              </ListItemButton>
            </List>

            {/* Chips de filtros ativos */}
            {(searchTerm || selectedConsole !== 'todos') && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Filtros Ativos:
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {searchTerm && (
                    <Chip
                      label={`Busca: "${searchTerm}"`}
                      size="small"
                      onDelete={() => setSearchTerm('')}
                    />
                  )}
                  {selectedConsole !== 'todos' && (
                    <Chip
                      label={`Console: ${selectedConsole}`}
                      size="small"
                      onDelete={() => setSelectedConsole('todos')}
                    />
                  )}
                </Stack>
              </Box>
            )}
          </Box>
        </Drawer>

        {/* Conteúdo principal */}
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Typography variant="h4" gutterBottom>
            {getStatusLabel(tabIndex)}
          </Typography>

          {filteredGames.length === 0 ? (
            <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
              Nenhum jogo encontrado com os filtros aplicados.
            </Typography>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {filteredGames.length} jogo(s) encontrado(s)
            </Typography>
          )}

          <Grid container spacing={2}>
            {filteredGames.map(game => (
              <Grid item xs={12} sm={6} md={4} key={game.id}>
                <GameCard game={game} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Container>
  );
}