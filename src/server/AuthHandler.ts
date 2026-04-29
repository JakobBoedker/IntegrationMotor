import '@servicenow/sdk/global'
import { GlideRecord, GlideDateTime } from '@servicenow/glide'
import { RESTMessageV2 } from '@servicenow/glide/sn_ws'
import { IntegrationRegistry, OAuthTokenResponse } from './types'

export class AuthHandler {
    getAuthHandler(integration: IntegrationRegistry): string {
        const authType = integration.auth_type;
        const time = new GlideDateTime();
        const tokenExpiry = integration.token_expiry;
        const tokenTime = new GlideDateTime(tokenExpiry);
        if (authType === 'OAuth2'){
            
            if (tokenExpiry === '' || time.after(tokenTime)){
                const token = this.fetchOAuthToken(integration);
                const gr: GlideRecord = new GlideRecord('x_1915483_engine_integrationregistry');
                const expiry = new GlideDateTime();
                expiry.addSeconds(token.expires_in)
                gr.get(integration.sys_id);
                gr.setValue('cached_token', token.access_token);
                gr.setValue('token_expiry', expiry);
                gr.update();
                return `Bearer ${token.access_token}`;
            }else{
                return `Bearer ${integration.cached_token}`;
            }

        }
        if (authType === "Basic"){
            return "Basic " + this.base64Encode(`${integration.username}:${integration.password}`);
        }

        if (authType === 'API Key'){
            return `Bearer ${integration.client_id}`
        }

        throw new Error(`Unsupported auth_type: ${integration.auth_type}`);
    }

    private base64Encode(str: string): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
        let result = '';
        let i = 0;
        
        while (i < str.length) {
            const a = str.charCodeAt(i++);
            const b = i < str.length ? str.charCodeAt(i++) : 0;
            const c = i < str.length ? str.charCodeAt(i++) : 0;
            
            const encoded = (a << 16) | (b << 8) | c;
            
            result += chars.charAt((encoded >> 18) & 63) +
                      chars.charAt((encoded >> 12) & 63) +
                      (i - 2 < str.length ? chars.charAt((encoded >> 6) & 63) : '=') +
                      (i - 1 < str.length ? chars.charAt(encoded & 63) : '=');
        }
        
        return result;
    }

    private buildFormData(params: {[key: string]: string}): string {
        const parts: string[] = [];
        for (const key in params) {
            if (params.hasOwnProperty(key) && params[key] != null) {
                parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(params[key]));
            }
        }
        return parts.join('&');
    }

    private fetchOAuthToken(integration: IntegrationRegistry): OAuthTokenResponse{
        const params: {[key: string]: string} = {
            'grant_type': 'client_credentials',
            'client_id': integration.client_id,
            'client_secret': integration.client_secret
        };
        
        if(integration.oauth_scope){
            params['scope'] = integration.oauth_scope;
        }
        
        const formBody = this.buildFormData(params);
        const restMessage = new RESTMessageV2();
        restMessage.setHttpMethod('POST');
        restMessage.setEndpoint(integration.token_url);
        restMessage.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
        restMessage.setRequestBody(formBody);
        const response = restMessage.execute();

        const responseBody = JSON.parse(response.getBody());

        return {
            access_token: responseBody[integration.oauth_token_path],
            expires_in: parseInt(responseBody[integration.oauth_expiry_path]),
        };

        
    }
}

