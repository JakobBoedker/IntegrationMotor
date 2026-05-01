import '@servicenow/sdk/global'
import { RESTMessageV2 } from '@servicenow/glide/sn_ws'
import {TransportResponse} from './types.js'

export class TransportClient {
    send (endpoint: string, method: string, payload: string, authHeader: string, timeoutMs: number): TransportResponse {
        const startTime = Date.now();
        try{
            const restMessage = new RESTMessageV2();
            restMessage.setHttpMethod(method);
            restMessage.setEndpoint(endpoint);
            restMessage.setRequestHeader('Authorization', authHeader);
            restMessage.setRequestHeader('Content-Type', 'application/json');
            restMessage.setRequestBody(payload);
            restMessage.setHttpTimeout(timeoutMs)
            const response = restMessage.execute();
            const differenceBetweenStartAndNow = Date.now() - startTime;
            const httpResponseStatus = response.getStatusCode();
            const responseBody = response.getBody();
            return {
                success: httpResponseStatus < 300 && httpResponseStatus >= 200 ? true : false,
                httpStatus: httpResponseStatus,
                body: responseBody,
                durationMs: differenceBetweenStartAndNow,
            }
        }catch(err){
            return {
                success: false,
                httpStatus: 0,
                body: '',
                durationMs: Date.now() - startTime,
                errorMessage: err.message
            }
        }
    }
}