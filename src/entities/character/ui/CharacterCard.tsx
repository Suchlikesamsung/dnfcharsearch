import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Stack,
  Divider,
  CardActionArea,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import type { SxProps, Theme } from '@mui/material/styles';
import type { CharacterSummary } from '../model/types';
import { getServerName } from '@/shared/constants/servers';

type Props = {
  item: CharacterSummary;
  clickable?: boolean;
  sx?: SxProps<Theme>;
};

import { memo } from 'react';

function CharacterCardBase({ item, clickable = true, sx }: Props) {
  const { serverId, characterId, characterName, level, jobName, jobGrowName } = item;

  const imgSrc = `https://img-api.neople.co.kr/df/servers/${serverId}/characters/${characterId}?zoom=1`;
  const jobFull = jobName ? `${jobName} - ${jobGrowName}` : jobGrowName;

  const content = (
    <CardContent sx={{ p: 1.5, position: 'relative', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ height: 24, mb: 1, position: 'relative' }}>
        <Chip
          size="small"
          label={getServerName(serverId)}
          sx={{
            position: 'absolute',
            top: 8,
            left: 12,
            bgcolor: 'grey.100',
            color: 'text.primary',
            fontWeight: 600,
            border: '1px solid',
            borderColor: 'grey.300',
          }}
        />
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          py: 1.25,
          minHeight: 150,
          background: 'radial-gradient(60% 40% at 50% 20%, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0) 70%)',
        }}
      >
        <img
          src={imgSrc}
          alt={`${characterName} (${getServerName(serverId)})`}
          width={180}
          height="auto"
          loading="lazy"
          style={{ display: 'block' }}
        />
      </Box>

      <Divider sx={{ my: 0.5, width: '100%' }} />

      <Stack spacing={1.25} alignItems="center" sx={{ flex: 1 }}>
        <Stack alignItems="center" spacing={0.5} sx={{ maxWidth: 240 }}>
          <Chip size="small" label="직업" sx={{ bgcolor: 'grey.100' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700, textAlign: 'center', wordBreak: 'keep-all' }}>
            {jobFull}
          </Typography>
        </Stack>

        <Stack alignItems="center" spacing={0.5}>
          <Chip size="small" label="레벨" sx={{ bgcolor: 'grey.100' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{level}</Typography>
        </Stack>

        <Stack alignItems="center" spacing={0.5}>
          <Chip size="small" label="케릭터명" sx={{ bgcolor: 'grey.100' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700, textAlign: 'center' }}>
            {characterName}
          </Typography>
        </Stack>

        <Divider sx={{ my: 0.25, width: '100%' }} />

        <Stack alignItems="center" spacing={0.5} sx={{ width: '100%' }}>
          <Chip size="small" label="고유 아이디"  sx={{ bgcolor: 'grey.100' }} />
          <Box
            sx={{
              width: '100%',
              px: 0.5,
              overflowX: 'auto',
              whiteSpace: 'nowrap',
              scrollbarWidth: 'thin',
              '&::-webkit-scrollbar': { height: 6 },
              textAlign: 'center',
            }}
          >
            <Typography
              variant="body2"
              component="div"
              sx={{
                display: 'inline-block',
                whiteSpace: 'nowrap',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                color: 'text.secondary',
                textAlign: 'center',
              }}
              title={characterId}
            >
              {characterId}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </CardContent>
  );

  return (
    <Card
      variant="outlined"
      sx={{
        background: 'linear-gradient(180deg, #ffffff 0%, #fafafa 100%)',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        boxShadow: '0 1px 2px rgba(0,0,0,.05), 0 6px 24px -12px rgba(0,0,0,.12)',
        overflow: 'hidden',
        height: '100%',
        ...sx,
      }}
    >
      {clickable ? (
        <CardActionArea
          component={RouterLink}
          to={`/timeline/${serverId}/${characterId}`}
          state={{ character: item }}
          sx={{ alignItems: 'stretch', height: '100%' }}
        >
          {content}
        </CardActionArea>
      ) : (
        content
      )}
    </Card>
  );
}

export const CharacterCard = memo(CharacterCardBase);
