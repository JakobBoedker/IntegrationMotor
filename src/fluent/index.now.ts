import '@servicenow/sdk/global'
import { Table, StringColumn, BooleanColumn, IntegerColumn, 
         DateTimeColumn, ReferenceColumn} from '@servicenow/sdk/core'

// ── Table 1: Integration Registry ──────────────────────────
export const x_1915483_engine_integrationregistry = Table({
  name: 'x_1915483_engine_integrationregistry',
  label: 'Integration Registry',
    schema: {
        oauth_token_path: StringColumn({ label: 'Oauth Token Path'}),
        oauth_expiry_path: StringColumn({ label: 'Oauth Expiry Path'}),
        oauth_scope: StringColumn({ label: 'OAuth Scope'}),
        name: StringColumn({ label: 'Name', mandatory: true }),
        direction: StringColumn({ 
            label: 'Direction', 
            choices: {
                choice1: {label: 'Inbound', sequence: 0},
                choice2: {label: 'Outbound', sequence: 1}, 
                choice3: {label: 'Bidirectional', sequence: 2}
            }, 
        }),
    format: StringColumn({
        label: 'Format', 
        choices: {
            choice1: {label: 'JSON', sequence: 0},
            choice2: {label: 'XML', sequence: 1},
            choice3: {label: 'CSV', sequence: 2},
        }
    }),
    csv_mode: StringColumn({ 
        label: 'CSV Mode', 
        choices: {
        choice1: {label: 'Inline', sequence: 0}, 
        choice2: {label: 'File', sequence: 1}}, 
    }),
    active: BooleanColumn({ label: 'Active' }),
    description: StringColumn({ label: 'Description', max_length: 1000 }),
    endpoint_url: StringColumn({ label: 'Endpoint URL' }),
    auth_type: StringColumn({ 
        label: 'Auth Type', 
        choices: {
            choice1: {label: 'OAuth2', sequence: 0},
            choice2:{label: 'Basic', sequence: 1},
            choice3:  {label: 'API Key', sequence: 2}
        }
    }),
    client_id: StringColumn({ label: 'Client ID' }),
    client_secret: StringColumn({ label: 'Client Secret' }),
    token_url: StringColumn({ label: 'Token URL' }),
    cached_token: StringColumn({ label: 'Cached Token' }),
    token_expiry: DateTimeColumn({ label: 'Token Expiry' }),
    username: StringColumn({ label: 'Username' }),
    password: StringColumn({ label: 'Password' }),
    timeout_ms: IntegerColumn({ label: 'Timeout (ms)' }),
    last_sync: DateTimeColumn({ label: 'Last Sync' }),
  },
})

// ── Table 2: Integration Table Map ─────────────────────────
export const x_1915483_engine_integrationtablemap = Table({
    name: 'x_1915483_engine_integrationtablemap',
    label: 'Integration Table Map',
    schema: {
        integration: ReferenceColumn({ 
            label: 'Integration', 
            referenceTable: Now.ID['x_1915483_engine_integrationregistry'] 
        }),
        sn_table: StringColumn({ label: 'SN Table' }),
        external_entity: StringColumn({ label: 'External Entity' }),

        trigger_type: StringColumn({ 
            label: 'Trigger Type', 
            choices: {
                choice1: {label: 'Insert', sequence: 0}, 
                choice2: {label: 'Update', sequence: 1},
                choice3: {label: 'Field Change', sequence: 2},
                choice4: {label: 'Scheduled', sequence: 3},
                choice5: {label: 'Manual', sequence: 4},
            },
        }),

        trigger_fields: StringColumn({ label: 'Trigger Fields' }),

        filter_condition: StringColumn({ label: 'Filter Condition' }),

        direction: StringColumn({ 
            label: 'Direction', 
            choices: {
                choice1: {label: 'Inbound', sequence: 0},
                choice2: {label: 'Outbound', sequence: 1},
                choice3: {label: 'Bidirectional', sequence: 2},
            },
        }),

        validation_script:  StringColumn({ label: 'Validation Script', max_length: 4000 }),
        on_validation_fail: StringColumn({ 
            label: 'On Validation Fail', 
            choices: {
                choice1: {label: 'Block', sequence:0},
                choice2: {label: 'Warn', sequence:1},
            } 
        }),
    },
})

// ── Table 3: Integration Field Map ─────────────────────────
export const x_1915483_engine_integrationfieldmap = Table({
    name: 'x_1915483_engine_integrationfieldmap',
    label: 'Integration Field Map',
    schema: {
        table_map: ReferenceColumn({ label: 'Table Map',  referenceTable: Now.ID['x_1915483_engine_integrationtablemap'] }),
        sn_field: StringColumn({ label: 'SN Field' }),
        external_field: StringColumn({ label: 'External Field' }),
        direction: StringColumn({ 
            label: 'Direction', 
            choices: {
                choice1: {label: 'Inbound', sequence: 0}, 
                choice2: {label: 'Outbound', sequence: 1}, 
                choice3: {label: 'Both', sequence: 2},
            }
         }),
        transform_script: StringColumn({ label: 'Transform Script', max_length: 4000 }),
        default_value: StringColumn({ label: 'Default Value' }),
        mandatory: BooleanColumn({ label: 'Mandatory' }),
    },
})

// ── Table 4: Integration Log ────────────────────────────────
export const x_1915483_engine_integrationlog = Table({
    name: 'x_1915483_engine_integrationlog',
    label: 'Integration Log',
    schema: {
        integration: ReferenceColumn({ 
            label: 'Integration', 
            referenceTable: Now.ID['x_1915483_engine_integrationregistry'] }),
        table_map: ReferenceColumn({ 
            label: 'Table Map', 
            referenceTable: Now.ID['x_1915483_engine_integrationtablemap'] }),
        direction: StringColumn({ 
            label: 'Direction', 
            choices: {
                choice1: {label: 'Inbound', sequence:0},
                choice2 : {label: 'Outbound', sequence:1},
            } 
        }),
        sn_record: StringColumn({ label: 'SN Record SysID' }),
        sn_table:  StringColumn({ label: 'SN Table' }),
        status: StringColumn({ 
            label: 'Status', 
            choices: {
                choice1: {label: 'Pending', sequence: 0},
                choice2: {label: 'Success', sequence: 1},
                choice3: {label: 'Failed', sequence: 2},
                choice4: {label: 'Retrying', sequence: 3},
                choice5: {label: 'Dead', sequence: 4},
                choice6: {label: 'Held', sequence: 5}
            }
        }),
        request_payload:   StringColumn({ label: 'Request Payload', max_length: 8000 }),
        response_payload:  StringColumn({ label: 'Response Payload', max_length: 8000 }),
        error_detail:      StringColumn({ label: 'Error Detail', max_length: 4000 }),
        http_status:       IntegerColumn({ label: 'HTTP Status' }),
        duration_ms:       IntegerColumn({ label: 'Duration (ms)' }),
        retry_count:       IntegerColumn({ label: 'Retry Count' }),
        max_retries:       IntegerColumn({ label: 'Max Retries' }),
        next_retry:        DateTimeColumn({ label: 'Next Retry' }),
        last_attempt:      DateTimeColumn({ label: 'Last Attempt' }),
  }
})
