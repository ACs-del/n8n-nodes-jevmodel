import type { IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';

export class JevModelApi implements ICredentialType {
  name = 'jevModelApi';
  displayName = 'JevModel API';
  documentationUrl = 'https://jevmodel.org/docs/';
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      description: 'Bearer API key created at https://jevmodel.org/dashboard/',
    },
    {
      displayName: 'Base URL',
      name: 'baseUrl',
      type: 'string',
      default: 'https://jevmodel.org',
      description: 'Override only if proxying through a private gateway.',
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

  test: ICredentialTestRequest = {
    request: {
      baseURL: '={{$credentials.baseUrl}}',
      url: '/v1/systemone',
      method: 'POST',
      body: {
        model: 'jev-latest',
        state: 'n8n credential health check',
        questions: {
          ok: {
            type: 'noul',
            instructions: 'Is this a simple connectivity test?',
          },
        },
      },
    },
  };
}
