import '@servicenow/sdk/global'
import {GlideDateTime, GlideRecord, gs} from '@servicenow/glide'
import { TransactionPayload } from './types'

export class LogWriter {
    createPending(payload: TransactionPayload): string {
        let gr: GlideRecord  = new GlideRecord('x_1915483_engine_integrationlog');
        gr.initialize();
        gr.setValue('integration', payload.integration.sys_id) ;
        gr.setValue('table_map', payload.tableMap.sys_id);
        gr.setValue('direction', payload.direction);
        gr.setValue('sn_record',payload.snRecordId)
        gr.setValue('sn_table', payload.snTable);
        gr.setValue('status',"Pending");
        gr.setValue('retry_count', 0);
        gr.setValue('max_retries', 3);
        return gr.insert();
    }

    markSuccess(logSysId: string, responsePayload: string, httpStatus: number, durationMs: number){
        let gr: GlideRecord = new GlideRecord('x_1915483_engine_integrationlog');
        gr.get(logSysId);
        gr.setValue('status', 'Success');
        gr.setValue('response_payload', responsePayload);
        gr.setValue('http_status', httpStatus);
        gr.setValue('duration_ms', durationMs);
        gr.setValue('last_attempt', new GlideDateTime());
        gr.update();
    }

    markFailed(logSysId: string, errorDetail: string, httpStatus: number, durationMs: number){
        let gr: GlideRecord = new GlideRecord('x_1915483_engine_integrationlog');
        let time = new GlideDateTime();
        gr.get(logSysId);
        const currentRetry = parseInt(gr.getValue('retry_count')) + 1;
        gr.setValue('retry_count', currentRetry);
        const secondsToAdd: number = Math.pow(2, currentRetry);
        gr.setValue('error_detail', errorDetail);
        gr.setValue('http_status', httpStatus);
        gr.setValue('duration_ms', durationMs);
        const maxRetries = parseInt(gr.getValue('max_retries'));
        time.addSeconds(secondsToAdd * 60)
        if (currentRetry >= maxRetries){
            gr.setValue('status', 'Dead');
            gr.update()
            this.sendDeadAlert(gr)
        }else{
            gr.setValue('status', 'Failed');
            gr.setValue('next_retry', time);
            gr.update()
        }

    }

    private sendDeadAlert(gr: GlideRecord){
        gs.eventQueue(
            'x_1915483_engine.integration.dead',
            gr,
            gr.getValue('sys_id'),
            gr.getValue('integration')
            );

    }

}