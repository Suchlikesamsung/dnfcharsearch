import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link as RouterLink, useLocation } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  CircularProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import RefreshIcon from '@mui/icons-material/Refresh';

import { Header } from '@/widgets/header';
import { fetchTimelineLastDays } from '@/features/timeline/model/fetch-timeline';
import {
  aggregateByDateAndCode,
  aggregateByCodeTotal,
  type DailyCodeStat,
  type CodeTotal,
} from '@/features/timeline/model/aggregate';
import { CharacterCard } from '@/entities/character/ui/CharacterCard';
import { CodeStatPill } from '@/features/timeline/ui/CodeStatPill';

import type { CharacterSummary } from '@/entities/character/model/types';
type LocationState = { character?: CharacterSummary };

function useElementHeight<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measureHeight = () => {
      const rect = element.getBoundingClientRect();
      setHeight(Math.ceil(rect.height));
    };

    measureHeight();

    const resizeObserver = new ResizeObserver(() => measureHeight());
    resizeObserver.observe(element);

    const timeout = setTimeout(measureHeight, 0);

    return () => {
      clearTimeout(timeout);
      resizeObserver.disconnect();
    };
  }, [ref]);

  return height;
}

export default function CharacterTimelinePage() {
  const { serverId = '', characterId = '' } = useParams();
  const { state } = useLocation() as { state?: LocationState };
  const character = state?.character;

  const [isLoading, setIsLoading] = useState(false);
  const [dailyStats, setDailyStats] = useState<DailyCodeStat[]>([]);
  const [codeStats, setCodeStats] = useState<CodeTotal[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<string>('');

  const cardRef = useRef<HTMLDivElement>(null);
  const cardHeight = useElementHeight(cardRef);

  const displayName = useMemo(
    () => character?.characterName ?? characterId.slice(0, 8),
    [character, characterId]
  );

  const fetchData = async () => {
    setError(null);
    setIsLoading(true);
    try {
      const { rows: data, range } = await fetchTimelineLastDays(serverId, characterId, 100);
      setDailyStats(aggregateByDateAndCode(data));
      setCodeStats(aggregateByCodeTotal(data));
      setDateRange(`${range.start.format('YYYY-MM-DD')} ~ ${range.end.format('YYYY-MM-DD')}`);
    } catch (error: unknown) {
      const message = (error as any)?.response?.data?.message ?? (error as Error)?.message ?? '타임라인 조회 실패';
      setError(message);
      try { console.error('timeline-fetch-failed', { serverId, characterId, error }); } catch {}
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [serverId, characterId]);

  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ mt: 3, mb: 6 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            캐릭터 타임라인 통계
          </Typography>
          <Button component={RouterLink} to="/" variant="outlined" size="small">
            ← 목록으로
          </Button>
        </Stack>

        <Grid container spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box ref={cardRef}>
              {character ? (
                <CharacterCard item={character} clickable={false} />
              ) : (
                <Box
                  sx={{
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.paper',
                    color: 'text.secondary',
                    border: '1px dashed',
                    borderColor: 'divider',
                    p: 4,
                  }}
                >
                  캐릭터 정보가 없습니다.
                </Box>
              )}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Paper
              variant="outlined"
              sx={{
                boxSizing: 'border-box',
                minHeight: cardHeight || undefined,
                pt: 3, pr: 1.5, pb: 2, pl: 1.5,
                borderRadius: 2,
                background: 'linear-gradient(180deg,#fff 0%,#fafafa 100%)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                alignItems={{ xs: 'flex-start', md: 'center' }}
                spacing={1}
                sx={{ mb: 1.5 }}
              >
                <Typography sx={{ fontWeight: 700 }}>
                  {displayName}의 최근 <b>100일</b>간 타임라인 코드별 통계
                </Typography>
                <Box sx={{ flex: 1 }} />
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography variant="body2" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
                    조회기간: <b>{dateRange || '최근 100일'}</b>
                  </Typography>
                  <IconButton aria-label="새로고침" onClick={fetchData} size="small" sx={{ ml: 0.5 }}>
                    <RefreshIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Stack>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                  gap: 1.25,
                  justifyItems: 'center',
                }}
              >
                {isLoading ? (
                  <Box sx={{ p: 3, textAlign: 'center', gridColumn: '1 / -1' }}>
                    <CircularProgress size={24} />
                  </Box>
                ) : error ? (
                  <Typography color="error" sx={{ py: 2, textAlign: 'center', gridColumn: '1 / -1' }}>
                    {error}
                  </Typography>
                ) : codeStats.length > 0 ? (
                  codeStats
                    .slice()
                    .sort((a, b) => b.count - a.count || a.code.localeCompare(b.code))
                    .map((stat) => (
                      <CodeStatPill
                        key={stat.code}
                        label={stat.codeName ?? stat.code}
                        count={stat.count}
                      />
                    ))
                ) : (
                  <Typography
                    sx={{ py: 2, textAlign: 'center', color: 'text.secondary', gridColumn: '1 / -1' }}
                  >
                    통계가 없습니다.
                  </Typography>
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Box
            sx={{
              px: 2,
              py: 1.25,
              borderBottom: '1px solid',
              borderColor: 'divider',
              background: 'linear-gradient(180deg,#fff 0%,#f7f7f7 100%)',
            }}
          >
            <Typography sx={{ fontWeight: 700 }}>
              {displayName}의 최근 100일간 타임라인 일별 / 코드별 통계
            </Typography>
          </Box>

          <Box sx={{ overflowX: 'auto' }}>
            <Table size="small" sx={{ minWidth: 720 }}>
                  <TableHead sx={{ position: 'sticky', top: 0, zIndex: 1, bgcolor: 'background.paper' }}>
                <TableRow>
                  <TableCell align="center">일자</TableCell>
                  <TableCell align="center">타임라인코드</TableCell>
                  <TableCell>타임라인코드명</TableCell>
                  <TableCell align="right">Count</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {dailyStats.map((stat, index) => (
                  <TableRow key={`${stat.date}-${stat.code}-${index}`} sx={{ '&:nth-of-type(odd)': { bgcolor: 'grey.50' } }}>
                    <TableCell align="center">{stat.date}</TableCell>
                    <TableCell align="center">{stat.code}</TableCell>
                    <TableCell>{stat.codeName ?? '-'}</TableCell>
                    <TableCell align="right">{stat.count.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Paper>
      </Container>
    </>
  );
}
