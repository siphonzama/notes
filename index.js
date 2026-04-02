import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import ejs from 'ejs';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const notes = [];
let id = 0;

app.get('/', (req, res ) => {
    res.render('index.ejs', { message: "" });
});

app.post('/notes', (req, res) => {
    const note = {
        id: id++,
        title: req.body.title,
        content: req.body.content
    }
    
    notes.push(note);
    res.render("index.ejs", {
    message: "Note added successfully"
    });
    
    console.log(notes);
})


app.get('/note', (req, res) => {
    res.render("note.ejs", { notes });
});

app.post("/delete/:id", (req, res) => {

    const noteId = parseInt(req.params.id);
    const index = notes.findIndex(note => note.id === noteId);
    if (index !== -1) {
        notes.splice(index, 1);
        id--;
    }
    res.redirect("/note");
    console.log(notes);
});

app.post("/edit/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const note = notes.find(note => note.id === id);
    if (note) {
    note.title = req.body.title;
    note.content = req.body.content;
    }
    res.redirect("/note");
    console.log(notes);
});



app.listen(PORT, (
    console.log(`Server is running on localhost:${PORT}`)
));