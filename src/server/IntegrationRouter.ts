import '@servicenow/sdk/global'
import { GlideRecord } from '@servicenow/glide'
import { TransactionPayload, IntegrationRegistry, IntegrationTableMap, IntegrationFieldMap } from './types'
import { LogWriter } from './LogWriter'
import { AuthHandler } from './AuthHandler'
import { FormatHandler } from './FormatHandler'
import { ValidationEngine } from './ValidationEngine'
import { FieldMapper } from './FieldMapper'
import { TransportClient } from './TransportClient'

export class IntegrationRouter {
    handleOutbound(snRecordId: string, snTable: string): void {
        const gr = new GlideRecord('x_1915483_engine_integrationtablemap');
        gr.addQuery('sn_table', snTable);
        gr.query();
        while(gr.next()){
            const integrationSysId = gr.getValue('integration');
            const integrationGr = new GlideRecord('x_1915483_engine_integrationregistry');
            integrationGr.get(integrationSysId);

            if (!integrationGr.getValue('active')){
                continue;
            }

            const direction = integrationGr.getValue('direction');
            if (direction === 'Inbound'){
                continue
            }

            const integration = this.loadIntegration(integrationGr.getValue('name'));
            const tableMap = this.loadTableMap(integrationSysId, snTable);
            const payload = this.buildPayload(integration, tableMap, snRecordId, snTable, 'Outbound');
            this.dispatch(payload);
        }
    }
    handleInbound(integrationKey: string, snTable: string, rawPayload: string): void {}
    handleScheduled(integrationName: string): void {}


    private loadIntegration(integrationName: string): IntegrationRegistry | null {
        const gr = new GlideRecord('x_1915483_engine_integrationregistry');
        gr.addQuery('name', integrationName);
        gr.addQuery('active', true);
        gr.query();
        if (gr.next()){
            return {
                sys_id: gr.getUniqueValue(),
                name: gr.getValue('name'),
                oauth_token_path: gr.getValue('oauth_token_path'),
                oauth_expiry_path: gr.getValue('oauth_expiry_path'),
                oauth_scope: gr.getValue('oauth_scope'),
                direction: gr.getValue('direction') as IntegrationRegistry['direction'],
                format: gr.getValue('format') as IntegrationRegistry['format'],
                csv_mode: gr.getValue('csv_mode') as IntegrationRegistry['csv_mode'],
                auth_type: gr.getValue('auth_type') as IntegrationRegistry['auth_type'],
                active: gr.getValue('active') === 'true',
                description: gr.getValue('description'),
                endpoint_url: gr.getValue('endpoint_url'),
                client_id: gr.getValue('client_id'),
                client_secret: gr.getValue('client_secret'),
                token_url: gr.getValue('token_url'),
                cached_token: gr.getValue('cached_token'),
                token_expiry: gr.getValue('token_expiry'),
                username: gr.getValue('username'),
                password: gr.getValue('password'),
                timeout_ms: parseInt(gr.getValue('timeout_ms')),
                last_sync: gr.getValue('last_sync'),
            }
        }else{
            return null;
        }
    }

    private loadTableMap(integrationSysId: string, snTable: string): IntegrationTableMap | null {
        const gr = new GlideRecord('x_1915483_engine_integrationtablemap');
        gr.addQuery('integration', integrationSysId);
        gr.addQuery('sn_table', snTable);
        gr.query();
        if (gr.next()){
            return {
                sys_id: gr.getUniqueValue(),
                name: gr.getValue('name'),
                integration: gr.getValue('integration'),
                sn_table: gr.getValue('sn_table'),
                external_entity: gr.getValue('external_entity'),
                trigger_type: gr.getValue('trigger_type') as IntegrationTableMap['trigger_type'],
                trigger_fields: gr.getValue('trigger_fields'),
                filter_condition: gr.getValue('filter_condition'),
                direction: gr.getValue('direction') as IntegrationTableMap['direction'],
                validation_script: gr.getValue('validation_script'),
                on_validation_fail: gr.getValue('on_validation_fail') as IntegrationTableMap['on_validation_fail'],
            }
        }else{
            return null;
        }
    }

    private loadFieldMaps(tableMapSysId: string): IntegrationFieldMap[] {
        const gr = new GlideRecord('x_1915483_engine_integrationfieldmap');
        let integrationFieldMapArray: IntegrationFieldMap[] = [];
        gr.addQuery('table_map', tableMapSysId);
        gr.query();
        while(gr.next()){
            integrationFieldMapArray.push({
                sys_id: gr.getUniqueValue(),
                name: gr.getValue('name'),
                table_map: gr.getValue('table_map'),
                sn_field: gr.getValue('sn_field'),
                external_field: gr.getValue('external_field'),
                direction: gr.getValue('direction') as IntegrationFieldMap['direction'],
                transform_script: gr.getValue('transform_script'),
                default_value: gr.getValue('default_value'),
                mandatory: gr.getValue('mandatory') === 'true',
            })
        }

        return integrationFieldMapArray;
    }

    private buildPayload(integration: IntegrationRegistry, tableMap: IntegrationTableMap, snRecordId: string, snTable: string, direction: 'Inbound' | 'Outbound'): TransactionPayload {
        return {
            integration: integration,
            tableMap: tableMap,
            fieldMaps: this.loadFieldMaps(tableMap.sys_id!),
            rawPayload: '',
            transformedPayload: '',
            snRecordId: snRecordId,
            snTable: snTable,
            direction: direction,
            logSysId: undefined,
        }
    }
    
    private dispatch(payload: TransactionPayload): void {
    }
}
