import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class BigdatacloudApi implements ICredentialType {
        name = 'N8nDevBigdatacloudApi';

        displayName = 'Bigdatacloud API';

        icon: Icon = { light: 'file:../nodes/Bigdatacloud/bigdatacloud.svg', dark: 'file:../nodes/Bigdatacloud/bigdatacloud.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.bigdatacloud.net',
                        required: true,
                        placeholder: 'https://api.bigdatacloud.net',
                        description: 'The base URL of your Bigdatacloud API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
