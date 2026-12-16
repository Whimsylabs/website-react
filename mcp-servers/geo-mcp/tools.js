const { recordSchema, sources } = require('../../scripts/seo-automation/geo-checks');
const limit = { type: 'integer', minimum: 1, maximum: 500 };
const country = { type: 'string', pattern: '^[a-zA-Z]{3}$', description: 'Optional market, e.g. GBR or USA.' };
const date = { type: 'string', description: 'YYYY-MM-DD' };

module.exports = [
  {
    name: 'get_google_ai_performance',
    description: 'Live Google Search Console generativeAI and overall web performance, previous period, top pages, education, industry and student pages, locales and markets. Days default to 28 through the last final day. Counts include AI Overviews and AI Mode. Use get_geo_checks for observed recommendations.',
    annotations: { readOnlyHint: true },
    inputSchema: { type: 'object', additionalProperties: false, properties: {
      days: { type: 'integer', minimum: 1, maximum: 365 }, endDate: date, country, limit
    } }
  },
  {
    name: 'get_geo_prompts',
    description: 'Unbranded buyer and student questions for repeatable search-enabled answer checks.',
    annotations: { readOnlyHint: true },
    inputSchema: { type: 'object', properties: {}, additionalProperties: false }
  },
  {
    name: 'get_geo_checks',
    description: 'Read locally reviewed search answers, independent direct citations, recommendations, and factual accuracy. A prompt with no observations is untested.',
    annotations: { readOnlyHint: true },
    inputSchema: { type: 'object', additionalProperties: false, properties: {
      source: { type: 'string', enum: sources }, startDate: date, endDate: date, country, limit
    } }
  },
  {
    name: 'record_geo_check',
    description: 'Store one reviewed answer locally for a prompt from get_geo_prompts. Use actual web-enabled answers only. Records source, market, assessments and public citation links. Repeating the same observation is safe.',
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: recordSchema
  },
  {
    name: 'get_geo_metrics',
    description: 'Query AI visibility (GEO) metrics data. Returns metrics about how WhimsyLabs appears in AI responses.',
    inputSchema: {
      type: 'object',
      properties: {
        startDate: {
          type: 'string',
          description: 'Start date in YYYY-MM-DD format'
        },
        endDate: {
          type: 'string',
          description: 'End date in YYYY-MM-DD format'
        },
        source: {
          type: 'string',
          enum: ['chatgpt', 'claude', 'perplexity', 'gemini', 'ai_overview', 'copilot', 'other'],
          description: 'Filter by AI source'
        },
        query: {
          type: 'string',
          description: 'Filter by query text (partial match)'
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results (default: 100)'
        }
      }
    }
  },
  {
    name: 'get_gsc_performance',
    description: 'Query Google Search Console performance data for queries and pages.',
    inputSchema: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['queries', 'pages'],
          description: 'Type of data to retrieve'
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results (default: 50)'
        },
        sortBy: {
          type: 'string',
          enum: ['clicks', 'impressions', 'ctr', 'position'],
          description: 'Sort results by metric'
        },
        minImpressions: {
          type: 'number',
          description: 'Minimum impressions filter'
        }
      }
    }
  },
  {
    name: 'compare_seo_geo',
    description: 'Compare matching queries from a recent cached Google export and historical model observations in the same period. Missing rows remain unreported.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'get_recommendations',
    description: 'Review suggestions based on recent local search exports and historical model observations. Includes dates, sample sizes and missing evidence.',
    inputSchema: {
      type: 'object',
      properties: {
        priority: {
          type: 'string',
          enum: ['high', 'medium', 'low', 'all'],
          description: 'Filter by priority level'
        }
      }
    }
  },
  {
    name: 'get_data_status',
    description: 'Check the status of available SEO and GEO data, including file counts and latest dates.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  }
];
