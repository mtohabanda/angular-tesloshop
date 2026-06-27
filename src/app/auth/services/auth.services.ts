import { computed, inject, Injectable, signal } from '@angular/core';
import { User } from '../interfaces/user.interface';
import { HttpClient } from '@angular/common/http';
import { AuthResponse } from './auth-response.interface';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { rxResource } from '@angular/core/rxjs-interop';
import { loggingInterceptor } from '../../shared/interceptors/logging.interceptor';

type authStatus = 'checking'|'authenticated'|'not-authenticated';
const baseUrl = environment.baseUrl;

@Injectable({providedIn: 'root'})
export class AuthService {
  private _authStatus = signal<authStatus>('checking');
  private _user =signal<User | null>(null);
  private _token = signal<string|null>(localStorage.getItem('token'))

  private http = inject(HttpClient);

  checkStatusResource = rxResource(
    {
      stream : ()=> this.checkStatus()
    });

  authStatus = computed(()=>{
    if(this._authStatus()==='checking') return 'checking';

    if(this._user()){
      return 'authenticated'
    }

    return 'not-authenticated';
  })

    user = computed<User|null>(()=> this._user());

    isUserAdmin = computed(()=> this._user()?.roles.some(role=>role.toLowerCase()==="admin"));

    token = computed(this._token);

  login(email:string, paswword: string):Observable<boolean>{
    return this.http.post<AuthResponse>(`${baseUrl}/auth/login`,{
      email:email,
      password:paswword
    }).pipe(
      map((resp)=> this.handleAuthSuccess(resp)),
      catchError((error:any)=> this.handleAuthError(error))
    )
  }
  register(email:string, paswword: string, fullName:string):Observable<boolean>{
    return this.http.post<AuthResponse>(`${baseUrl}/auth/register`,{
      email:email,
      password:paswword,
      fullName:fullName
    }).pipe(
      map((resp)=> this.handleAuthSuccess(resp)),
      catchError((error:any)=> this.handleAuthError(error))
    )
  }

  checkStatus():Observable<boolean>{
    const token = localStorage.getItem('token');
    if(!token){
      this.logout();
      return of(false)
    }

    return this.http
    .get<AuthResponse>(`${baseUrl}/auth/check-status`,{
      // headers:{
      //   Authorization:`Bearer ${token}`,
      // }
    }).
    pipe(
      map((resp)=> this.handleAuthSuccess(resp)),
      catchError((error:any)=> this.handleAuthError(error))
    )
  }

  logout(){
    this._user.set(null);
    this._token.set(null);
    this._authStatus.set('not-authenticated')

    localStorage.removeItem('token')
  }

  private handleAuthSuccess({token, user}: AuthResponse){
    this._user.set(user);
    this._authStatus.set('authenticated');
    this._token.set(token);

    localStorage.setItem('token', token)
    return true
  }

  private handleAuthError(error: any){
    this.logout();
    return of(false);
  }

}
