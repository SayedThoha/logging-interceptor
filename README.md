# Angular HTTP Logging Interceptor

This project includes a custom **Angular HTTP interceptor** that logs HTTP responses and handles errors globally using RxJS operators.

## ✨ Features

- Logs the URL and status code of every successful HTTP response.
- Catches HTTP errors and displays an alert to notify the user.
- Enhances debugging and monitoring during development.
- Built using `HttpInterceptorFn`, `tap`, and `catchError` from RxJS.

## 📦 Technologies

- Angular
- RxJS
- TypeScript

## 🧠 How It Works

The interceptor listens to every HTTP request:
- On success: logs the URL and HTTP status.
- On error: logs the status code and shows an alert message.
