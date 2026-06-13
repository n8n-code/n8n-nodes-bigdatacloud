import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Ip Geolocation With Confidence Area And Hazard Report API",
					"value": "Ip Geolocation With Confidence Area And Hazard Report API",
					"action": "IP Geolocation with Confidence Area and Hazard Report API",
					"description": "This API returns additional security hazard report in addition to confidence area and locality information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/data/ip-geolocation-full"
						}
					}
				},
				{
					"name": "Ip Geolocation With Confidence Area API",
					"value": "Ip Geolocation With Confidence Area API",
					"action": "IP Geolocation with Confidence Area API",
					"description": "Returns list of geocoordinates which represents estimated geolocation confidence area.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/data/ip-geolocation-with-confidence"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /data/ip-geolocation-full",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area And Hazard Report API"
					]
				}
			}
		},
		{
			"displayName": "Ip",
			"name": "ip",
			"description": "IPv4 IP address in a string or numeric format. If omitted, the caller’s IP address is assumed\n",
			"default": "193.114.112.122",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area And Hazard Report API"
					]
				}
			}
		},
		{
			"displayName": "Locality Language",
			"name": "localityLanguage",
			"description": "Preferred language for locality names in ISO 639-1 format, such as 'en' for English, 'es' for Spanish etc. Please note: 147 common world languages are supported, full list here, but not all languages are available for every location. If requested language is not available for a requested location it will default to English, if no English is available, the native, local names will be provided\n",
			"default": "en",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "localityLanguage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area And Hazard Report API"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"description": "Your API key\n",
			"default": "{{API KEY}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area And Hazard Report API"
					]
				}
			}
		},
		{
			"displayName": "GET /data/ip-geolocation-with-confidence",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area API"
					]
				}
			}
		},
		{
			"displayName": "Ip",
			"name": "ip",
			"description": "IPv4 IP address in a string or numeric format. If omitted, the caller’s IP address is assumed\n",
			"default": "193.114.112.122",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area API"
					]
				}
			}
		},
		{
			"displayName": "Locality Language",
			"name": "localityLanguage",
			"description": "Preferred language for locality names in ISO 639-1 format, such as 'en' for English, 'es' for Spanish etc. Please note: 147 common world languages are supported, full list here, but not all languages are available for every location. If requested language is not available for a requested location it will default to English, if no English is available, the native, local names will be provided\n",
			"default": "en",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "localityLanguage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area API"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"description": "Your API key\n",
			"default": "{{API KEY}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Ip Geolocation With Confidence Area API"
					]
				}
			}
		},
];
