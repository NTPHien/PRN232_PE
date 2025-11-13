import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../lib/supabaseClient';
import { Container, AppBar, Toolbar, Typography, Button, Grid, TextField, MenuItem, Select, InputLabel, FormControl, IconButton, Box } from '@mui/material';
import SortIcon from '@mui/icons-material/Sort';
import MovieCard from '../components/MovieCard';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [sortBy, setSortBy] = useState('created_at');

  const fetchMovies = async () => {
    let q = supabase.from('movies').select('*');
    const { data, error } = await q;
    if (error) {
      console.error(error);
    } else {
      setMovies(data || []);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this movie?')) return;
    const { error } = await supabase.from('movies').delete().eq('id', id);
    if (error) console.error(error);
    else fetchMovies();
  };

  const genres = Array.from(new Set(movies.map(m => m.genre).filter(Boolean)));

  const filtered = movies
    .filter(m => m.title.toLowerCase().includes(query.toLowerCase()))
    .filter(m => (genreFilter ? m.genre === genreFilter : true))
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Movie Manager</Typography>
          <Link href="/add" passHref><Button color="inherit">Add Movie</Button></Link>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField label="Search by title" fullWidth value={query} onChange={e => setQuery(e.target.value)} />
          </Grid>
          <Grid item xs={6} md={3}>
            <FormControl fullWidth>
              <InputLabel id="genre-label">Genre</InputLabel>
              <Select labelId="genre-label" label="Genre" value={genreFilter} onChange={e => setGenreFilter(e.target.value)}>
                <MenuItem value="">All</MenuItem>
                {genres.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} md={3}>
            <FormControl fullWidth>
              <InputLabel id="sort-label">Sort</InputLabel>
              <Select labelId="sort-label" label="Sort" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <MenuItem value="created_at">Newest</MenuItem>
                <MenuItem value="title">Title</MenuItem>
                <MenuItem value="rating">Rating</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Grid container spacing={2}>
            {filtered.map(movie => (
              <Grid item key={movie.id} xs={12} sm={6} md={4}>
                <MovieCard movie={movie} onDelete={() => handleDelete(movie.id)} />
              </Grid>
            ))}
            {filtered.length === 0 && (
              <Grid item xs={12}><Typography>No movies found.</Typography></Grid>
            )}
          </Grid>
        </Box>
      </Container>
    </div>
  );
}
