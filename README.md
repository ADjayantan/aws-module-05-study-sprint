# Study Sprint | AWS Lambda and API Gateway

[Try the planner](https://jayantan-study-sprint.vercel.app/) · [See a JSON response](https://jayantan-study-sprint.vercel.app/api/plan?minutes=60)

Module 05 of the AWS Cloud & DevOps internship at Codomax Digital Solutions, by Jayantan AD.

The working demo runs on a Vercel Function. It uses the same handler tested locally for AWS Lambda. The AWS SAM template defines the API Gateway integration. Deployment and testing on AWS are pending account activation.

## One request

Enter the number of minutes you want to study. The API schedules up to 25 minutes per session and a five-minute break only between sessions. It stores no personal data.

```http
GET /api/plan?minutes=60
```

```json
{"minutes":60,"sessions":[25,25,10],"breakMinutes":10,"totalMinutes":70}
```

A missing value, duplicate parameter or non-integer outside the accepted format gets HTTP 400. Valid inputs are whole numbers from 1 to 240.

## How it works

- `public/index.html` calls the API and displays the plan.
- `api/plan.mjs` adapts the live Vercel request to the Lambda event format.
- `src/handler.mjs` accepts an HTTP API v2 event and returns a status, headers and a JSON body. The function runs on demand without a server for the application developer to maintain.
- `template.yaml` defines a GET route on an API Gateway HTTP API. AWS SAM configures the Lambda integration and invoke permission.

## Test and deploy

Run `npm test` with Node.js 24 or newer. The five tests check the example, session boundaries, all 240 valid study times, invalid inputs and unsupported methods. The handler has no third-party dependencies.

After AWS access is active, use the AWS SAM CLI with an authenticated AWS account. Review the generated role and public API before confirming. Requests and logs can incur charges.

```sh
sam validate --lint
sam build
sam deploy --guided --stack-name jayantan-study-sprint --region ap-south-1
```

Open the printed SampleRequest URL and compare it with the example. Change 60 to 241 and check for HTTP 400. The stack deploys the API only. The live page uses its same-origin Vercel endpoint. Use `sam delete --stack-name jayantan-study-sprint --region ap-south-1` to retire the AWS demo.

[AWS HTTP API events](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-httpapi.html) | [Lambda integration](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html)
