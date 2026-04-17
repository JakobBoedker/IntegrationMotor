import '@servicenow/sdk/global'
import { GlideScopedEvaluator } from '@servicenow/glide'
import type {TransactionPayload, ValidationResult } from './types.js'

export class ValidationEngine {
    validate(payload: TransactionPayload): ValidationResult{
        if (!payload.tableMap.validation_script){
            return {valid: true, message: 'No validation script configured'};
        }
        try{
            const evaluator = new GlideScopedEvaluator();
            evaluator.putVariable('payload', payload);
            evaluator.putVariable('tableMap', payload.tableMap)
            const result = evaluator.evaluateScript(
                payload.tableMap.validation_script,
                'validation_result'
            ) as ValidationResult;
        }catch(err){
            return {valid: false, message: `Validation script error: ${err.message}`};
        }
        return { valid: false, message: 'Unknown validation error' };
    }
}