import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '10s',
  thresholds: {
    checks: ['rate==1.0'],
    http_req_failed: ['rate==0.0'],
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  const res = http.get('https://vchavkin49-sys.github.io/444/', { headers: { 'Cache-Control': 'no-cache' } });

  check(res, {
    'статус ответа 200 OK': (r) => r.status === 200,
    'тип контента text/html': (r) =>
      (r.headers['Content-Type'] || r.headers['content-type'] || '').includes('text/html'),
    'есть заголовок Калькулятор рендера': (r) =>
      r.body.includes('Калькулятор рендера'),
    'есть поле ввода frameTime': (r) =>
      r.body.includes('id="frameTime"'),
    'есть кнопка Рассчитать время рендера': (r) =>
      r.body.includes('Рассчитать время рендера'),
  });

  sleep(1);
}
