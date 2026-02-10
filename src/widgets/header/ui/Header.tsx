import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';


export function Header() {
  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ minHeight: { xs: 56, md: 64 }, px: { xs: 2, md: 3 } }}>
        <IconButton edge="start" sx={{ mr: 1 }} href="/" component="a">
          <img src="/logo.svg" 
          alt="logo" 
          width={96}
          style={{ height: 'auto', display: 'block' }}
          />
        </IconButton>
            <Typography
      variant="h6"
      noWrap
      sx={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        fontSize: { xs: '0.95rem', md: '1.05rem' },
      }}
    >
          케릭터 검색
        </Typography>
      </Toolbar>
    </AppBar>
  );
}