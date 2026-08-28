import { Component, OnInit, NgZone } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CrudService } from 'src/app/service/crud.service';

@Component({
  selector: 'app-edit-book',
  templateUrl: './edit-book.component.html',
  styleUrls: ['./edit-book.component.css']
})
export class EditBookComponent implements OnInit {
  getId: any;
  bookForm: FormGroup;

  constructor(
    public formBuilder: FormBuilder,
    private router: Router,
    private ngZone: NgZone,
    private activatedRoute: ActivatedRoute,
    private crudService: CrudService
  ) {
    this.getId = this.activatedRoute.snapshot.paramMap.get('id');

    this.bookForm = this.formBuilder.group({
      isbn: [''],
      title: [''],
      author: [''],
      description: [''],
      published_year: [''],
      publisher: ['']
    });
  }

  ngOnInit(): void {
    this.crudService.GetBook(this.getId).subscribe(res => {
      this.bookForm.patchValue({
        isbn: res['isbn'] || '',
        title: res['title'] || '',
        author: res['author'] || '',
        description: res['description'] || '',
        published_year: res['published_year'] || '',
        publisher: res['publisher'] || ''
      });
    });
  }

  onUpdate(): any {
    this.crudService.UpdateBook(this.getId, this.bookForm.value)
      .subscribe({
        next: () => {
          this.ngZone.run(() => this.router.navigateByUrl('/books-list'));
        },
        error: (err) => console.log(err)
      });
  }
}
