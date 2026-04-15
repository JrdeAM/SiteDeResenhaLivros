import { Component, Input } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-pag-title',
  imports: [],
  templateUrl: './pag-title.component.html',
  styleUrl: './pag-title.component.scss'
})
export class PagTitleComponent {
@Input() title= '';
}
