# Payment gateway load test

**20,000 payments. 200 concurrent users. 0 failures.**

[![Load test report](load-test/preview.jpg)](https://koustabhgoswamicr7.github.io/payment-gateway-loadtest/load-test/)

**[Watch the 2-minute demo](https://koustabhgoswamicr7.github.io/payment-gateway-loadtest/demo/)** · **[Open the report](https://koustabhgoswamicr7.github.io/payment-gateway-loadtest/load-test/)** · [Raw JMeter dashboard](https://koustabhgoswamicr7.github.io/payment-gateway-loadtest/load-test/jmeter-dashboard/index.html) · [Source code of the gateway](https://github.com/KOUSTABHGOSWAMICR7/payment-gateway-distributed-microservices)

| Result | Value |
|---|---|
| Payments accepted | 20,000 of 20,000 |
| Failed requests | 0 of 40,000 |
| Throughput | about 150 requests a second (75 payments a second) |
| Response time | 1,288 ms on average, 2,369 ms at the 95th percentile |

The system under test is a payment gateway built with Java, Spring Boot, Kafka, Redis, PostgreSQL and Kubernetes. Each JMeter user creates an order and then starts a UPI payment through the API gateway.

Everything, including JMeter, ran on one laptop, so these numbers describe that setup and not a production cluster. The bank is simulated.
