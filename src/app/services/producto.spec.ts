import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProductoServicio } from '../services/producto.service';

describe('ProductoServicio', () => {
  let service: ProductoServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule] // 👈 para simular HttpClient
    });
    service = TestBed.inject(ProductoServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
