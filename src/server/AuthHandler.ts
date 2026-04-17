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
            return "Basic " + btoa(`${integration.username}:${integration.password}`);
        }

        if (authType === 'API Key'){
            return `Bearer ${integration.client_id}`
        }

        throw new Error(`Unsupported auth_type: ${integration.auth_type}`);
    }

    private fetchOAuthToken(integration: IntegrationRegistry): OAuthTokenResponse{
        const params = new URLSearchParams()
        params.append('grant_type', 'client_credentials');
        params.append('client_id', integration.client_id);
        params.append('client_secret', integration.client_secret);
        if(integration.oauth_scope){
            params.append('scope', integration.oauth_scope);
        }
        const formBody = params.toString();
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


