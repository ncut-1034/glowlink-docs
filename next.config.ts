import { createMDX } from 'fumadocs-mdx/next';
import type { NextConfig } from 'next';
import { manualBasePath } from './lib/manual';

const withMDX = createMDX();

const config: NextConfig = {
  basePath: manualBasePath,
  output: 'standalone',
  outputFileTracingIncludes: {
    // Node 24 resolves @swc/helpers through module-sync, but Next 15 does not trace all ESM helpers.
    '*': [
      './node_modules/.pnpm/@swc+helpers@*/node_modules/@swc/helpers/esm/**/*',
      '../node_modules/.pnpm/@swc+helpers@*/node_modules/@swc/helpers/esm/**/*',
    ],
  },
  reactStrictMode: true,
  compress: true,
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: '/', destination: '/zh-CN/guide/getting-started', permanent: false },
      // 客户端旧版本已内置这些帮助地址。
      {
        source: '/zh-CN/guide/build/workflow/:path*',
        destination: '/zh-CN/guide/agent/workflow/:path*',
        permanent: false
      },
      {
        source: '/zh-CN/guide/build/general/:path*',
        destination: '/zh-CN/guide/agent/workflow/general/:path*',
        permanent: false
      },
      // 工作流节点文档合并后的旧路径重定向
      {
        source: '/zh-CN/guide/agent/workflow/nodes/ai_chat',
        destination: '/zh-CN/guide/agent/workflow/nodes/basics',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/dataset_search',
        destination: '/zh-CN/guide/agent/workflow/nodes/basics',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/question_classify',
        destination: '/zh-CN/guide/agent/workflow/nodes/basics',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/content_extract',
        destination: '/zh-CN/guide/agent/workflow/nodes/basics',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/tool',
        destination: '/zh-CN/guide/agent/workflow/nodes/basics',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/user-selection',
        destination: '/zh-CN/guide/agent/workflow/nodes/interaction',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/form-input',
        destination: '/zh-CN/guide/agent/workflow/nodes/interaction',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/http',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/reply',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/tfswitch',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/text_editor',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/variable_update',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/code_run',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/loop',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/loop_run',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/parallel_run',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/sandbox-v2',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/document_parse',
        destination: '/zh-CN/guide/agent/workflow/nodes/execution',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/custom_feedback',
        destination: '/zh-CN/guide/agent/workflow/nodes',
        permanent: false
      },
      {
        source: '/zh-CN/guide/agent/workflow/nodes/knowledge_base_search_merge',
        destination: '/zh-CN/guide/agent/workflow/nodes',
        permanent: false
      },
      {
        source: '/zh-CN/openapi/share',
        destination: '/zh-CN/guide/agent/publish',
        permanent: false
      },
      {
        source: '/zh-CN/guide/build/skill/:path*',
        destination: '/zh-CN/guide/skill',
        permanent: false
      },
      {
        source: '/zh-CN/guide/version/cloud/terms',
        destination: '/zh-CN/guide/appendix/terms',
        permanent: false
      },
      {
        source: '/zh-CN/guide/version/cloud/privacy',
        destination: '/zh-CN/guide/appendix/privacy',
        permanent: false
      }
    ];
  },
  async headers() {
    return [
      {
        source: '/deploy/:path*',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
        ],
      },
    ];
  },
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
    domains: ['oss.laf.run', 'static.ppinfra.com', 'cdn.jsdelivr.net'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'oss.laf.run',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'static.ppinfra.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default withMDX(config);
