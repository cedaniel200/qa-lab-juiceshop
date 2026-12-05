import http from 'k6/http'
import { check, sleep } from 'k6'

export const options = {
  vus: 3,        // 2–5: es una prueba de humo
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
}

export default function () {
  const res = http.get(`${__ENV.BASE_URL}/`)
  check(res, { 'responde 200': (r) => r.status === 200 })
  sleep(1)
}