import { Paper, Box, Typography } from '@mui/material';

type Props = {
  label: string;
  count: number;
};

export function CodeStatPill({ label, count }: Props) {
  return (
    <Paper
      variant="outlined"
      sx={{
        width: { xs: '92%', md: '60%' },
        justifySelf: 'center',
        px: { xs: 0.75, md: 1 },
        py: { xs: 0.75, md: 1 },
        borderRadius: 999,
        borderColor: 'primary.light',
        background: 'linear-gradient(180deg, rgba(33,150,243,.06), rgba(33,150,243,.02))',
        transition: 'transform .15s ease, box-shadow .15s ease, background .15s ease',
        boxShadow: '0 1px 2px rgba(0,0,0,.03)',
        '&:hover': {
          boxShadow: '0 3px 12px rgba(0,0,0,.08)',
          transform: 'translateY(-0.5px)',
          background: 'linear-gradient(180deg, rgba(33,150,243,.07), rgba(33,150,243,.035))',
        },
      }}
      role="group"
      aria-label={`${label} ${count}회`}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 0.5, md: 0.75 },
            minWidth: 0,
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
              pr: 0.75,
              fontSize: { xs: 12, md: 13 },
              lineHeight: 1.6,
              minWidth: 0,
              flex: '1 1 auto',
          }}
          title={label}
        >
          {label}
        </Typography>

        <Box
          sx={{
              px: { xs: 0.5, md: 0.75 },
              py: { xs: 0.1, md: 0.2 },
            borderRadius: 999,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            fontWeight: 700,
              fontSize: { xs: 10, md: 11 },
            lineHeight: 1.6,
            flexShrink: 0,
          }}
        >
          {count}회
        </Box>
      </Box>
    </Paper>
  );
}
