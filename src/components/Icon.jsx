import {
  BadgeDollarSign,
  Briefcase,
  CalendarClock,
  Clapperboard,
  Home,
  Image as ImageIcon,
  ImagePlus,
  LayoutGrid,
  Mail,
  MessageSquare,
  MonitorPlay,
  Palette,
  Rocket,
  Scissors,
  Search,
  SquareKanban,
  UserRound,
  Wrench,
} from 'lucide-react';

const map = {
  home: Home,
  user: UserRound,
  services: Briefcase,
  portfolio: LayoutGrid,
  tools: Wrench,
  contact: Mail,
  channel: MonitorPlay,
  monetized: BadgeDollarSign,
  upload: CalendarClock,
  seo: Search,
  thumbnail: ImageIcon,
  editing: Clapperboard,
  va: Mail,
  trello: SquareKanban,
  rocket: Rocket,
  mail: Mail,
  palette: Palette,
  scissors: Scissors,
  message: MessageSquare,
  image: ImagePlus,
};

export default function Icon({ name, size = 20, ...rest }) {
  const C = map[name] || LayoutGrid;
  return <C size={size} aria-hidden="true" {...rest} />;
}
