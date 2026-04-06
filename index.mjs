import express from 'express';
import fetch from "node-fetch";
import rickAndMorty from "rick-and-morty";




const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));


app.get('/', (req, res) => {
   res.render('home');
});

//rick and morty using url api
app.get('/rickAndMorty', async (req, res) => {
   const ids = [1, 2, 3, 4, 5];
   const responses = await Promise.all(ids.map(id => fetch(`https://rickandmortyapi.com/api/character/${id}`)));
   const characters = await Promise.all(responses.map(response => response.json()));
   res.render('rickAndMorty', { characters });
});

//find rick and morty characters by name
app.get('/rickAndMortyCharacterInfo', async (req, res) => {
   const characterName = req.query.characterName;
   if (!characterName) {
      return res.render('rickAndMortyCharacterInfo', { character: null, error: 'Please provide a character name' });
   }
   const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${characterName}`);
   const data = await response.json();
   if (data.results && data.results.length > 0) {
      const character = data.results[0];
      res.render('rickAndMortyCharacterInfo', { character, error: null });
   } else {
      res.render('rickAndMortyCharacterInfo', { character: null, error: 'Character not found' });
   }
});

//gif
app.get('/gif', (req, res) => {
   const gifUrl = rickAndMorty.random();
   res.render('gif', { gifUrl });
});

//random character
app.get('/randomCharacter', async (req, res) => {
   const randomId = Math.floor(Math.random() * 826) + 1;
   const response = await fetch(`https://rickandmortyapi.com/api/character/${randomId}`);
   const data = await response.json();
   res.render('randomCharacter', { character: data });
});

//random episode
app.get('/rickAndMortyEpisode', async (req, res) => {
   const randomId = Math.floor(Math.random() * 51) + 1;
   const response = await fetch(`https://rickandmortyapi.com/api/episode/${randomId}`);
   const data = await response.json();
   res.render('rickAndMortyEpisode', { episode: data });
});

app.listen(3000, () => {
   console.log('server started');
});
