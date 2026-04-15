import { Component, Input } from '@angular/core';


@Component({
  standalone: true,
  selector: 'app-sheet',
  imports: [],
  templateUrl: './sheet.component.html',
  styleUrl: './sheet.component.scss'
})
export class SheetComponent {
  @Input() img = '';
  @Input() title = '';
  @Input() author = '';
  @Input() year = '';
  @Input() pages = '';
  @Input() genre = '';
  @Input() rating = '';
}
