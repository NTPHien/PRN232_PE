import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../lib/supabaseClient';
import { Container, TextField, Button, AppBar, Toolbar, Typography, Box } from '@mui/material';
import Link from 'next/link';

export default function EditPage() {
  const router = useRouter();
  const { id } = router.query;
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [rating, setRating] = useState('');
  const [posterUrl, setPosterUrl] = useState('');

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const { data, error } = await supabase.from('movies').select('*').eq('id', id).single();
      if (error) {
        console.error(error);
      } else if (data) {
        setTitle(data.title || '');
        setGenre(data.genre || '');
        setRating(data.rating ? String(data.rating) : '');
        setPosterUrl(data.poster_url || '');
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert('Title is required');
    const { error } = await supabase.from('movies').update({ title, genre: genre || null, rating: rating ? parseInt(rating) : null, poster_url: posterUrl || null }).eq('id', id);
    if (error) {
      console.error(error);
      alert('Failed to update');
    } else {
      router.push('/');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Edit Movie</Typography>
          <Link href="/" passHref><Button color="inherit">Back</Button></Link>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }} maxWidth="sm">
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField label="Title" value={title} onChange={e => setTitle(e.target.value)} required />
          <TextField label="Genre" value={genre} onChange={e => setGenre(e.target.value)} />
          <TextField label="Rating (1-5)" value={rating} onChange={e => setRating(e.target.value)} type="number" inputProps={{ min: 1, max: 5 }} />
          <TextField label="Poster URL" value={posterUrl} onChange={e => setPosterUrl(e.target.value)} />
          <Button type="submit" variant="contained">Save</Button>
        </Box>
      </Container>
    </div>
  );
}
