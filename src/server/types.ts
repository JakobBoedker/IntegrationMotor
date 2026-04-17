export interface IntegrationRegistry {
    sys_id?: string,
    name: string,
    oauth_token_path: string,
    oauth_expiry_path: string,
    oauth_scope?: string,
    direction: "Inbound" | "Outbound" | "Bidirectional",
    format: "JSON" | "XML" | "CSV",
    csv_mode: "Inline" | "File",
    auth_type: "OAuth2" | "Basic" | "API Key",
    active: boolean,
    description: string,
    endpoint_url: string,
    client_id: string,
    client_secret: string,
    token_url: string,
    cached_token: string,
    token_expiry: string,
    username: string,
    password: string,
    timeout_ms: number,
    last_sync: string,
}

export interface IntegrationTableMap  {
    sys_id?: string,
    name: string,
    integration: string,
    sn_table: string,
    external_entity: string,
    trigger_type: "Insert" | "Update" | "Field Change" | "Scheduled" | "Manual",
    trigger_fields: string,
    filter_condition: string,
    direction: "Inbound" | "Outbound" | "Bidirectional",
    validation_script: string,
    on_validation_fail: "Block" | "Warn",
}

export interface IntegrationFieldMap {
    sys_id?: string,
    name: string,
    table_map: string,
    sn_field: string,
    external_field: string,
    direction: "Inbound" | "Outbound" | "Both",
    transform_script: string,
    default_value: string,
    mandatory: boolean,
}

export interface IntegrationLog {
    sys_id?: string,
    name: string,
    integration: string,
    table_map: string,
    direction: "Inbound" | "Outbound",
    sn_record: string,
    sn_table: string,
    status: "Pending" | "Success" | "Failed" | "Retrying" | "Dead" | "Held",
    request_payload: string,
    response_payload?: string,
    error_detail?: string,
    http_status: number,
    duration_ms: number,
    retry_count: number,
    max_retries: number,
    next_retry?: string,
    last_attempt?: any,
}

export interface TransactionPayload {
    integration: IntegrationRegistry
    tableMap: IntegrationTableMap
    fieldMaps: IntegrationFieldMap[]
    rawPayload: string          // raw JSON/XML/CSV from external system or SN
    transformedPayload: string  // after FieldMapper has processed it
    snRecordId: string
    snTable: string
    direction: 'Inbound' | 'Outbound'
    logSysId?: string           // set after LogWriter creates the log record
}

export interface ValidationResult {
    valid: boolean
    message: string
}

export interface OAuthTokenResponse {
    access_token: string,
    expires_in: number,
}

export interface TransportResponse {
    success: boolean,
    httpStatus: number,
    body: string,
    durationMs: number,
    errorMessage?: string,
}