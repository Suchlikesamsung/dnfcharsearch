import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { SearchCombo } from '@/features/search';
import { CharacterCard } from '@/entities/character/ui/CharacterCard';
import { Header } from '@/widgets/header';
import { useSearchStore } from '@/features/search/model/search-store';

const CARD_WIDTH = 280;
const GAP = 16;
const MAX_COLS = 5;
const GRID_MAX_WIDTH = CARD_WIDTH * MAX_COLS + GAP * (MAX_COLS - 1);

export default function MainPage() {
  const rows = useSearchStore((s) => s.rows);
  const serverFilter = useSearchStore((s) => s.serverFilter);
  const displayRows = serverFilter === 'all' ? rows : rows.filter((r) => r.serverId === serverFilter);

  return (
    <>
      <Header />
      <Container maxWidth="xl" sx={{ mt: 3, mb: 6 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2.5,
            mb: 4,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              textAlign: 'center',
              fontSize: { xs: '1.05rem', md: '1.25rem' },
              whiteSpace: 'nowrap',
            }}
          >
            던전앤파이터 캐릭터 / 타임라인 검색
          </Typography>
          <Box
            component="img"
            src="/public/dnfLogo.webp"
            alt="DNF Logo"
            sx={{ maxWidth: 420, height: 'auto', opacity: 0.9 }}
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <SearchCombo placeholder="캐릭명을 입력하세요" />
        </Box>

        <Box
          sx={{
            mx: 'auto',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: `repeat(auto-fit, minmax(${CARD_WIDTH}px, 1fr))`,
            },
            gap: `${GAP}px`,
            alignItems: 'stretch',
            justifyItems: 'center',
          }}
        >
          {displayRows.map((row) => (
            <CharacterCard key={row.characterId} item={row} sx={{ width: CARD_WIDTH, height: '100%' }} />
          ))}
        </Box>
      </Container>
    </>
  );
}