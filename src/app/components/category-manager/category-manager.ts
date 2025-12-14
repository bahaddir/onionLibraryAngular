import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   
import { lastValueFrom } from 'rxjs';

import { CategoryResponseModel, CreateCategoryRequest, UpdateCategoryRequest } from '../../models/category';

@Component({
  selector: 'app-category-manager', 
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './category-manager.html',
  styleUrl: './category-manager.css'
})
export class CategoryManagerComponent implements OnInit {
  
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7233/api/Category';

  // signaller
  categories = signal<CategoryResponseModel[]>([]);
  selectedCategory = signal<CategoryResponseModel | null>(null);
  newCategoryName = signal<string>(''); 
  editCategoryName = signal<string>('');


  // sayfa ilk acildiginda ne olacagi:
  async ngOnInit() {
    await this.loadCategories();
  }

  async loadCategories() {
    try {
      const data = await lastValueFrom(this.http.get<CategoryResponseModel[]>(this.apiUrl));
      this.categories.set(data);
    } catch (error) {
      console.error('hata:', error);
    }
  }

  async addCategory(event?: Event) {
    if(event) event.preventDefault(); //sayfa yenilenmesini engeller
    if (!this.newCategoryName()) return; //kategori name girilmemisse islem yapma 

    const body: CreateCategoryRequest = { categoryName: this.newCategoryName() };

    try {
      await lastValueFrom(this.http.post(this.apiUrl, body, { responseType: 'text' }));
      await this.loadCategories(); //listeyi guncelle
      this.newCategoryName.set(''); //post atildiktan sonra input kutusunu bosalt
    } catch (error) {
      console.error('hata:', error);
    }
  }

  async deleteCategory(id: number, event: Event) {
    event.stopPropagation(); // tiklandiginda sadece butonu calistirir. satira tiklanmaz
    if (!confirm('kategori silinecek. emin misiniz')) return; //onay kutusu gonder
    try {
      await lastValueFrom(this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }));
      if (this.selectedCategory()?.id === id) this.selectedCategory.set(null);
      await this.loadCategories(); //silme sonrasi listeyi guncelle
    } catch (error) { console.error(error); }
  }

  async updateCategory() {
    const current = this.selectedCategory(); //secili kategori
    const newName = this.editCategoryName(); //inputta yazan yeni kategoryname
    if (!current || !newName) return;

    const body: UpdateCategoryRequest = { id: current.id, categoryName: newName };
    try {
      await lastValueFrom(this.http.put(this.apiUrl, body, { responseType: 'text' }));
      await this.loadCategories(); //yenile
    } catch (error) { console.error(error); }
  }

  //kategori secme -> guncelleme islemi icin
  selectCategory(category: CategoryResponseModel) {
    this.selectedCategory.set(category);
    this.editCategoryName.set(category.categoryName);
  }


  onInputChange(event: Event, signalToUpdate: any) {
    const value = (event.target as HTMLInputElement).value;
    signalToUpdate.set(value);
  }
}