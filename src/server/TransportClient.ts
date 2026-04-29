import '@servicenow/sdk/global'
import { RESTMessageV2 } from '@servicenow/glide/sn_ws'
import {TransportResponse} from './types.js'

export class TransportClient {
    send (endpoint: string, method: string, payload: string, authHeader: string, timeoutMs: number): TransportResponse {
        return;
    }
}