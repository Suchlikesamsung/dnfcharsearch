import { useMemo, useState } from 'react';
import { Box, Select, MenuItem, TextField, Button, CircularProgress } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useServers } from '../model/userServers';
import { dnf } from '@/shared/api/dnf';
import { useSearchStore } from '../model/search-store';

type Props = {
  placeholder?: string;
};

export function SearchCombo({ placeholder = '캐릭명을 입력하세요' }: Props) {
  const { options: servers, loading: loadingServers } = useServers();

  const {
    serverId, keyword, rows, serverFilter,
    setServerId, setKeyword, setRows, setServerFilter, resetBeforeSearch
  } = useSearchStore();

  const [searching, setSearching] = useState(false);

  const serverLabelMap = useMemo(() => {
    const m = new Map<string, string>();
    servers.forEach((o) => { if (o.value !== 'all') m.set(o.value, o.label); });
    return m;
  }, [servers]);

  const uniqueServerIds = useMemo(() => {
    const serverIdSet = new Set<string>();
    rows.forEach((row: any) => row?.serverId && serverIdSet.add(row.serverId));
    return Array.from(serverIdSet);
  }, [rows]);

  const handleSearch = async () => {
    const searchTerm = keyword.trim();
    if (!searchTerm) return;

    resetBeforeSearch();

    setSearching(true);
    try {
      const res = await dnf.get(`/servers/${serverId}/characters`, {
        params: { characterName: searchTerm, wordType: 'full', limit: 200 }, // wordType은 필요시 변경 바랍니다. 
      });
      const nextRows = Array.isArray(res.data?.rows) ? res.data.rows : [];
      setRows(nextRows);
    } finally {
      setSearching(false);
    }
  };

  const handleServerFilterClick = (id: string) => setServerFilter(id);

  const searchBarWrapSx = { width: { xs: 'min(88vw, 420px)', sm: 420 } } as const;
  const buttonsWrapSx = { width: { xs: 'min(96vw, 720px)', md: 'min(96vw, 960px)' }, alignSelf: 'center' } as const;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, alignItems: 'center', width: '100%' }}>
      <Box sx={searchBarWrapSx}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0, p: 0, border: 'none', borderRadius: 0, width: '100%' }}>
          <Select
            size="small"
            value={serverId}
            onChange={(e) => setServerId(String(e.target.value))}
            sx={{
              minWidth: 120, flexShrink: 0,
              '& fieldset': { borderRight: 0 },
              '&:hover fieldset': { borderRight: 0 },
              '&.Mui-focused fieldset': { borderRight: 0 },
              borderTopRightRadius: 0, borderBottomRightRadius: 0,
              '& .MuiOutlinedInput-notchedOutline': { borderTopRightRadius: 0, borderBottomRightRadius: 0 },
            }}
            renderValue={(selected) => {
              if (!selected) return '전체';
              return servers.find((o) => o.value === selected)?.label ?? selected;
            }}
          >
            {servers.map((o) => (
              <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
            ))}
          </Select>

          <TextField
            size="small"
            placeholder={placeholder}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            sx={{
              flex: 1,
              '& .MuiOutlinedInput-root': { borderRadius: 0 },
              '& .MuiOutlinedInput-notchedOutline': { borderLeft: 0, borderRight: 0 },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderLeft: 0, borderRight: 0 },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderLeft: 0, borderRight: 0 },
            }}
          />

          <Button
            variant="contained"
            disableElevation
            onClick={handleSearch}
            disabled={searching || !keyword.trim()}
            startIcon={searching ? <CircularProgress size={16} /> : <SearchIcon />}
            sx={{ px: 2.5, whiteSpace: 'nowrap', minWidth: 88, borderTopLeftRadius: 0, borderBottomLeftRadius: 0, height: 40 }}
          >
            검색
          </Button>
        </Box>
      </Box>

      {rows.length > 0 && (
        <Box
          role="group"
          sx={{
            ...buttonsWrapSx,
            display: { xs: 'grid', md: 'flex' },
            gridTemplateRows: { xs: 'repeat(2, auto)', md: 'none' },
            gridAutoFlow: { xs: 'column', md: 'row' },
            gridAutoColumns: { xs: 'max-content', md: 'unset' },
            flexWrap: { xs: 'unset', md: 'nowrap' },
            overflowX: { xs: 'visible', md: 'auto' },
            gap: 1,
            alignItems: 'center',
            justifyContent: 'center',
            px: 0.5,
            scrollbarWidth: 'thin',
            '&::-webkit-scrollbar': { height: 6 },
            pointerEvents: searching ? 'none' : 'auto',
          }}
        >
          <Button
            size="small"
            variant={serverFilter === 'all' ? 'contained' : 'outlined'}
            onClick={() => handleServerFilterClick('all')}
            sx={{ textTransform: 'none', flexShrink: 0 }}
          >
            전체
          </Button>
          {uniqueServerIds.map((id) => (
            <Button
              key={id}
              size="small"
              variant={serverFilter === id ? 'contained' : 'outlined'}
              onClick={() => handleServerFilterClick(id)}
              sx={{ textTransform: 'none', flexShrink: 0 }}
            >
              {serverLabelMap.get(id) ?? id}
            </Button>
          ))}
        </Box>
      )}
    </Box>
  );
}