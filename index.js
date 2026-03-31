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
    res.render('index.ejs');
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

app.listen(PORT, (
    console.log(`Server is running on localhost:${PORT}`)
));