import { ConsoleType } from '../types/ConsoleTypeEnum';
import { GameStatus } from '../types/GameStatusEnum';

export interface Game {
  id: string;
  title: string;
  status: GameStatus;
  console: ConsoleType;
  image: string;
}

export const games: Game[] = [
  {
    id: '1',
    title: 'Sonic the Hedgehog',
    status: GameStatus.DISPONIVEL,
    console: ConsoleType.MEGA_DRIVE,
    image: '/images/Sonic1_MEGA.jpg',
  },
  {
    id: '2',
    title: 'Donkey Kong Country',
    status: GameStatus.LOCADO,
    console: ConsoleType.SUPER_NINTENDO,
    image: '/images/donkey.jpg',
  },
  {
    id: '3',
    title: 'Street Fighter II',
    status: GameStatus.EM_BREVE,
    console: ConsoleType.SUPER_NINTENDO,
    image: '/images/street.jpg',
  },
  {
    id: '4',
    title: 'Mortal Kombat',
    status: GameStatus.DISPONIVEL,
    console: ConsoleType.MEGA_DRIVE,
    image: '/images/MK1_MEGA.jpg',
  },
  {
    id: '5',
    title: 'Super Mario World',
    status: GameStatus.LOCADO,
    console: ConsoleType.SUPER_NINTENDO,
    image: '/images/mario-world.jpg',
  },
  {
    id: '6',
    title: 'Golden Axe',
    status: GameStatus.DISPONIVEL,
    console: ConsoleType.MEGA_DRIVE,
    image: '/images/GoldenAxe_MEGA.jpg',
  },
];

export { ConsoleType, GameStatus };