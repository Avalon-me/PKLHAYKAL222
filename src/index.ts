import express, {Request, Response} from 'express';
import { request } from 'node:http';

const app = express();
const PORT = 3000;

app.use(express.json());

interface Book {
    id:number;
    title:string;
    author:string;
    year:number;
}

let books: Book[] = [];

app.get('/books', (req: Request, res: Response) => {
    res.status(200).json({data:books});
});

app.get('/books/:id', (req: Request, res: Response) => {
    const bookId = parseInt(req.params.id as string);
    const book = books.find(b => b.id === bookId);

    if (!book){
        return res.status(404).json({message:'Buku Tidak Ada/Ditemukan'})
    }
    res.status(280).json({data:book});
});

app.post('/books', (req: Request, res: Response) => {
    const {title, author, year} = req.body as { title:string;author:string;year:number};

    const bukubaru: Book = {
        id: books.length > 0 ? books [books.length - 1].id + 1 :1,
        title,
        author,
        year
    };

    books.push(bukubaru);
    res.status(201).json({message:'buku ditambahkan!', data:bukubaru});
});


app.put('/books/:id', (req:Request,res:Response) => {
    const bookId = parseInt(req.params.id as string);
    const {title,author,year} = req.body as {title:string, author:string, year:number};

    const bookindex = books.findIndex(b => b.id === bookId);

    if(bookindex == -1) {
        return res.status(404).json({message:'Buku Tidak Ada/Ditemukan'});
    }
    books[bookindex] = {...books[bookindex], title, author, year};
    res.status(200).json({message:'buku berhasil di update', data:books[bookindex]});
});

//AVALON RULE!!!

app.delete('/books/:id', (req:Request,res:Response) => {
    const bookId = parseInt(req.params.id as string);
    const bookindex = books.findIndex(b => b.id == bookId);

    if (bookindex === -1) {
        return res.status(404).json({message:'Buku tidak ada/ ditemukan :('});
    }
    books.splice(bookindex, 1);
    res.status(200).json({message:'Buku telah dihapus !!!!!!!!!'});
});

app.listen(PORT, () => {
    console.log(`Server berjalan : http://localhost:${PORT}`);
});