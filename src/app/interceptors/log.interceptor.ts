import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';

export const logInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response) {
        console.log(`${req.url} responded with status`, event.status);
      }
    }),
    catchError((err) => {
      console.log(err);

      alert(`${err.status} error`);
      return throwError(() => new Error(err.message));
    })
  );
};
