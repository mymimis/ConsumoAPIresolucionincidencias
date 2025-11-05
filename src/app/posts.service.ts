import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

export interface Post {
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private baseUrl: string = "https://jsonplaceholder.typicode.com/posts";

  constructor(private http: HttpClient) {}

  getPosts() {
    return this.http.get<Post[]>(this.baseUrl).pipe(
      map(posts => posts.slice(0, 10))
    );
  }

  get post() {
    return toSignal(this.getPosts());
  }
}













/*@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private baseUrl : string="https://jsonplaceholder.typicode.com/posts"

  constructor(private http:HttpClient) { }
  getPosts(){
    return this.http.get<Post[]>(this.baseUrl).pipe(map(posts => posts.slice(0,10)));
  }

  post=toSignal(this.getPosts());
  
}//cierre de la clase
*/