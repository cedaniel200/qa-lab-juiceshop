import http from 'k6/http'
import { check, sleep } from 'k6'

export const options = {
  startVUs: 0,  // con stages no se escribe `vus`
  stages: [
    { duration: '20s', target: 10 },  // sube hasta 10
    { duration: '30s', target: 10 },  // sostiene
    { duration: '10s', target: 0 },   // baja a 0
  ],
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
