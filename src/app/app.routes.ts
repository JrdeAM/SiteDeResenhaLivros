import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { BookComponent } from './book/book.component';
import { BooksComponent } from './books/books.component';
import { StartComponent } from './start/start.component';

export const routes: Routes = [
    { path: 'about', component: AboutComponent },
    { path: 'book/:id', component: BookComponent },
    { path: 'books', component: BooksComponent},
    { path: '', component: StartComponent}
];
