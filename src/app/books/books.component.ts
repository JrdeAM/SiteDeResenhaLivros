import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PagTitleComponent } from '../pag-title/pag-title.component';

@Component({
  standalone: true,
  selector: 'app-books',
  imports: [CommonModule, RouterModule,FormsModule, PagTitleComponent],
  templateUrl: './books.component.html',
  styleUrl: './books.component.scss'
})
export class BooksComponent {
  search = '';
  bookList = [
    {
      "id": 1,
      "title": "Dom Casmurro",
      "author": "Machado de Assis",
      "desc": "Um clássico da literatura brasileira que explora ciúmes, memória e traição.",
      "img": "https://via.placeholder.com/150?text=Dom+Casmurro"
    },
    {
      "id": 2,
      "title": "O Senhor dos Anéis",
      "author": "J.R.R. Tolkien",
      "desc": "Uma jornada épica em um mundo de fantasia para destruir um anel poderoso.",
      "img": "https://via.placeholder.com/150?text=LOTR"
    },
    {
      "id": 3,
      "title": "Harry Potter e a Pedra Filosofal",
      "author": "J.K. Rowling",
      "desc": "Um jovem descobre que é um bruxo e inicia sua jornada em Hogwarts.",
      "img": "https://via.placeholder.com/150?text=Harry+Potter"
    },
    {
      "id": 4,
      "title": "O Pequeno Príncipe",
      "author": "Antoine de Saint-Exupéry",
      "desc": "Uma fábula poética sobre amizade, amor e o essencial invisível aos olhos.",
      "img": "https://via.placeholder.com/150?text=Pequeno+Principe"
    },
    {
      "id": 5,
      "title": "A Revolução dos Bichos",
      "author": "George Orwell",
      "desc": "Uma sátira política sobre poder e corrupção em uma fazenda.",
      "img": "https://via.placeholder.com/150?text=Animal+Farm"
    },
    {
      "id": 6,
      "title": "O Código Da Vinci",
      "author": "Dan Brown",
      "desc": "Um thriller que envolve mistérios religiosos e sociedades secretas.",
      "img": "https://via.placeholder.com/150?text=Da+Vinci"
    },
    {
      "id": 7,
      "title": "Orgulho e Preconceito",
      "author": "Jane Austen",
      "desc": "Uma história clássica de amor e julgamentos sociais na Inglaterra.",
      "img": "https://via.placeholder.com/150?text=Pride+Prejudice"
    },
    {
      "id": 8,
      "title": "O Hobbit",
      "author": "J.R.R. Tolkien",
      "desc": "A aventura de Bilbo Bolseiro em busca de um tesouro guardado por um dragão.",
      "img": "https://via.placeholder.com/150?text=Hobbit"
    },
    {
      "id": 9,
      "title": "Moby Dick",
      "author": "Herman Melville",
      "desc": "A obsessiva caça à baleia branca liderada pelo Capitão Ahab.",
      "img": "https://via.placeholder.com/150?text=Moby+Dick"
    },
    {
      "id": 10,
      "title": "Crime e Castigo",
      "author": "Fiódor Dostoiévski",
      "desc": "Um mergulho psicológico na mente de um jovem criminoso.",
      "img": "https://via.placeholder.com/150?text=Crime+Castigo"
    },
    {
      "id": 11,
      "title": "A Metamorfose",
      "author": "Franz Kafka",
      "desc": "Um homem acorda transformado em um inseto gigante.",
      "img": "https://via.placeholder.com/150?text=Metamorfose"
    },
    {
      "id": 12,
      "title": "O Alquimista",
      "author": "Paulo Coelho",
      "desc": "Uma jornada espiritual em busca de um sonho pessoal.",
      "img": "https://via.placeholder.com/150?text=Alquimista"
    },
    {
      "id": 13,
      "title": "Percy Jackson e o Ladrão de Raios",
      "author": "Rick Riordan",
      "desc": "Um jovem descobre ser filho de um deus grego.",
      "img": "https://via.placeholder.com/150?text=Percy+Jackson"
    },
    {
      "id": 14,
      "title": "Jogos Vorazes",
      "author": "Suzanne Collins",
      "desc": "Uma competição mortal em um futuro distópico.",
      "img": "https://via.placeholder.com/150?text=Hunger+Games"
    },
    {
      "id": 15,
      "title": "A Menina que Roubava Livros",
      "author": "Markus Zusak",
      "desc": "Uma história emocionante narrada pela Morte durante a Segunda Guerra.",
      "img": "https://via.placeholder.com/150?text=Book+Thief"
    },
    {
      "id": 16,
      "title": "Drácula",
      "author": "Bram Stoker",
      "desc": "O clássico conto do vampiro mais famoso da literatura.",
      "img": "https://via.placeholder.com/150?text=Dracula"
    },
    {
      "id": 17,
      "title": "Frankenstein",
      "author": "Mary Shelley",
      "desc": "Um cientista cria uma criatura que foge ao seu controle.",
      "img": "https://via.placeholder.com/150?text=Frankenstein"
    },
    {
      "id": 18,
      "title": "It: A Coisa",
      "author": "Stephen King",
      "desc": "Um grupo de amigos enfrenta uma entidade maligna que assume várias formas.",
      "img": "https://via.placeholder.com/150?text=IT"
    }
  ]

  listaAuxiliar:any = [] as any;

  ngOnInit() {
    this.bookList.sort((a,b)=> a.title.localeCompare(b.title));
    this.listaAuxiliar = this.bookList;

  }

  searchBooks() {
    this.bookList = this.listaAuxiliar.filter((book: any) => book.title.toUpperCase().includes(this.search.toUpperCase()))
  }

}
