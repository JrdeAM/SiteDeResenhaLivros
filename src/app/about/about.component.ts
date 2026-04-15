import { Component } from '@angular/core';
import { PagTitleComponent } from '../pag-title/pag-title.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [PagTitleComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

}
