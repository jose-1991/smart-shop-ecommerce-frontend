import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => { http.verify(); localStorage.clear(); });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('isLoggedIn returns false when no token', () => {
    expect(service.isLoggedIn).toBeFalse();
  });

  it('login posts credentials and stores token', () => {
    const mockResponse = {
      token: 'test-jwt', type: 'Bearer',
      id: 1, name: 'Test', email: 'test@test.com', role: 'USER'
    };

    service.login({ email: 'test@test.com', password: 'pass123' }).subscribe(res => {
      expect(res.token).toBe('test-jwt');
      expect(localStorage.getItem('token')).toBe('test-jwt');
      expect(service.isLoggedIn).toBeTrue();
    });

    const req = http.expectOne(`${environment.apiUrl}/auth/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'test@test.com', password: 'pass123' });
    req.flush(mockResponse);
  });

  it('register posts data and stores token', () => {
    const mockResponse = {
      token: 'reg-jwt', type: 'Bearer',
      id: 2, name: 'New User', email: 'new@test.com', role: 'USER'
    };

    service.register({ name: 'New User', email: 'new@test.com', password: 'pass123' }).subscribe(res => {
      expect(res.token).toBe('reg-jwt');
      expect(service.currentUser?.name).toBe('New User');
    });

    const req = http.expectOne(`${environment.apiUrl}/auth/register`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('logout clears storage and user', () => {
    localStorage.setItem('token', 'some-token');
    localStorage.setItem('user', JSON.stringify({ id: 1, name: 'Test', email: 'test@test.com', role: 'USER' }));

    service.logout();

    expect(localStorage.getItem('token')).toBeNull();
    expect(service.currentUser).toBeNull();
    expect(service.isLoggedIn).toBeFalse();
  });

  it('getToken returns stored token', () => {
    localStorage.setItem('token', 'my-token');
    expect(service.getToken()).toBe('my-token');
  });
});
