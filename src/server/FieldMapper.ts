import '@servicenow/sdk/global'
import { GlideRecord, GlideScopedEvaluator } from '@servicenow/glide'
import { TransactionPayload, IntegrationFieldMap } from './types'

export class FieldMapper {
    mapOutbound(payload: TransactionPayload): object{
        const result: Record<string, any> = {}
       
        const outboundFields = payload.fieldMaps.filter(
            fm => fm.direction === 'Outbound' || fm.direction === 'Both'
        )

        for (const field of outboundFields){
            let value = this.getSnFieldValue(payload.snRecordId, payload.snTable, field.sn_field);

            if (field.transform_script){
                value = this.applyTransform(value, field.transform_script, field);
            }

            if (!value && field.default_value){
                value = field.default_value;
            }
            if (!value && field.mandatory){
                throw new Error(`Mandatory field missing: ${field.sn_field}`);
            }

            result[field.external_field] = value;
        }
        return result;
    }
    mapInbound(payload: TransactionPayload, externalData: object): object{
        const result: Record<string, any> = {};
        
        const inboundFields = payload.fieldMaps.filter(
            fm => fm.direction === 'Inbound' || fm.direction === 'Both'
        )
        for (const field of inboundFields){
            let value = externalData[field.external_field];

            if (field.transform_script){
                value = this.applyTransform(value, field.transform_script, field);
            }

            if (!value && field.default_value){
                value = field.default_value;
            }
            if (!value && field.mandatory){
                throw new Error(`Mandatory field missing : ${field.sn_field}`);
            }
            result[field.sn_field] = value;
        }
        return result;
    }

    private applyTransform(value: any, script: string, fieldMap: IntegrationFieldMap): any {
            try{
                const evaluator = new GlideScopedEvaluator();
                evaluator.putVariable('value', value);
                evaluator.putVariable('fieldMap', fieldMap);
                const result = evaluator.evaluateScript(script, 'transformed_value');
                return result;
            }catch(err){
                throw new Error(`Transform failed for field ${fieldMap.sn_field}: ${err.message}`);
            }
    }

    private getSnFieldValue(snRecordId: string, snTable: string, fieldName: string): any {
        const gr = new GlideRecord(snTable);
        gr.get(snRecordId);
        return gr.getValue(fieldName);
    }
}