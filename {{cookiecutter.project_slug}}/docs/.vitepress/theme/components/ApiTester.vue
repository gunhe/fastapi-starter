<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { toJava, toNode, toPython } from 'curlconverter'
import { useData } from 'vitepress'

const { isDark } = useData()

const method = ref('GET')
const url = ref('https://httpbin.org/get')
const headers = ref('')
const body = ref('')

const loading = ref(false)
const error = ref('')
const result = ref(null)

const languages = [
  { label: 'Python', lang: 'python', generate: toPython },
  { label: 'Java', lang: 'java', generate: toJava },
  { label: 'Node', lang: 'javascript', generate: toNode }
]
const activeLanguage = ref('Python')
const highlightedCode = ref('')
let highlighter

function requestHeaders() {
  const parsed = headers.value.trim() ? JSON.parse(headers.value) : {}
  const hasContentType = Object.keys(parsed).some(
    (key) => key.toLowerCase() === 'content-type'
  )
  if (body.value.trim() && !hasContentType) {
    parsed['Content-Type'] = 'application/json'
  }
  return parsed
}

const shellQuote = (value) => `'${String(value).replace(/'/g, `'\\''`)}'`

const curlCommand = computed(() => {
  try {
    const parts = ['curl', '-X', method.value, shellQuote(url.value)]
    for (const [key, value] of Object.entries(requestHeaders())) {
      parts.push('-H', shellQuote(`${key}: ${value}`))
    }
    if (!['GET', 'HEAD'].includes(method.value) && body.value.trim()) {
      parts.push('--data-raw', shellQuote(body.value))
    }
    return parts.join(' ')
  } catch {
    return ''
  }
})

const generatedCode = computed(() => {
  if (!curlCommand.value) return '# 请先填写合法的 URL 和 JSON 请求头'
  const language = languages.find((item) => item.label === activeLanguage.value)
  try {
    return language.generate(curlCommand.value)
  } catch (e) {
    return `# 代码生成失败：${e.message}`
  }
})

async function highlight() {
  if (!highlighter) return
  const language = languages.find((item) => item.label === activeLanguage.value)
  highlightedCode.value = highlighter.codeToHtml(generatedCode.value, {
    lang: language.lang,
    theme: isDark.value ? 'github-dark' : 'github-light'
  })
}

onMounted(async () => {
  const [
    { createHighlighterCore },
    { createOnigurumaEngine },
    python,
    java,
    javascript,
    githubDark,
    githubLight
  ] = await Promise.all([
    import('shiki/core'),
    import('shiki/engine/oniguruma'),
    import('@shikijs/langs/python'),
    import('@shikijs/langs/java'),
    import('@shikijs/langs/javascript'),
    import('@shikijs/themes/github-dark'),
    import('@shikijs/themes/github-light')
  ])
  highlighter = await createHighlighterCore({
    themes: [githubDark, githubLight],
    langs: [python, java, javascript],
    engine: createOnigurumaEngine(import('shiki/wasm'))
  })
  await highlight()
})

watch([generatedCode, activeLanguage, isDark], highlight)

async function send() {
  loading.value = true
  error.value = ''
  result.value = null

  let parsedHeaders
  try {
    parsedHeaders = requestHeaders()
  } catch {
    error.value = '请求头不是合法的 JSON'
    loading.value = false
    return
  }

  const started = performance.now()
  try {
    const res = await fetch(url.value, {
      method: method.value,
      headers: parsedHeaders,
      body:
        ['GET', 'HEAD'].includes(method.value) || !body.value.trim()
          ? undefined
          : body.value
    })
    const text = await res.text()
    let data = text
    try {
      data = JSON.parse(text)
    } catch {
      // 非 JSON 响应按纯文本展示
    }
    result.value = {
      status: res.status,
      ok: res.ok,
      time: Math.round(performance.now() - started),
      data
    }
  } catch (e) {
    error.value = `${e.name}: ${e.message}（跨域请求需要目标接口返回 CORS 头）`
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="api-tester">
    <div class="row">
      <select v-model="method">
        <option>GET</option>
        <option>POST</option>
        <option>PUT</option>
        <option>PATCH</option>
        <option>DELETE</option>
      </select>
      <input v-model="url" type="url" placeholder="https://example.com/api" />
      <button :disabled="loading" @click="send">
        {{ loading ? '请求中…' : '发送请求' }}
      </button>
    </div>

    <label>
      请求头（JSON，可留空）
      <textarea
        v-model="headers"
        rows="2"
        placeholder='{"Authorization": "Bearer xxx"}'
      />
    </label>

    <label v-if="method !== 'GET' && method !== 'HEAD'">
      请求体（JSON）
      <textarea v-model="body" rows="4" placeholder='{"name": "test"}' />
    </label>

    <p v-if="error" class="error">{{ error }}</p>

    <div v-if="result" class="result">
      <p>
        状态：<b :class="result.ok ? 'ok' : 'fail'">{{ result.status }}</b>
        <span class="time">{{ result.time }} ms</span>
      </p>
      <pre>{{ typeof result.data === 'string' ? result.data : JSON.stringify(result.data, null, 2) }}</pre>
    </div>

    <div class="code-demo">
      <div class="tabs">
        <button
          v-for="language in languages"
          :key="language.label"
          :class="{ active: language.label === activeLanguage }"
          @click="activeLanguage = language.label"
        >
          {{ language.label }}
        </button>
      </div>
      <div v-if="highlightedCode" class="highlighted" v-html="highlightedCode" />
      <pre v-else>{{ generatedCode }}</pre>
    </div>
  </div>
</template>

<style scoped>
.api-tester {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
}

.row {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.row select,
.row input,
textarea {
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  padding: 6px 8px;
  font-size: 14px;
}

.row input {
  flex: 1;
  min-width: 0;
}

.row button {
  border: 0;
  border-radius: 6px;
  background: var(--vp-c-brand-1);
  color: #fff;
  padding: 6px 16px;
  cursor: pointer;
}

.row button:disabled {
  opacity: 0.6;
  cursor: default;
}

label {
  display: block;
  margin-bottom: 12px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

textarea {
  display: block;
  width: 100%;
  margin-top: 4px;
  font-family: var(--vp-font-family-mono);
  resize: vertical;
}

.error {
  color: var(--vp-c-danger-1);
}

.result pre {
  max-height: 360px;
  overflow: auto;
}

.ok {
  color: var(--vp-c-success-1);
}

.fail {
  color: var(--vp-c-danger-1);
}

.time {
  margin-left: 12px;
  color: var(--vp-c-text-3);
  font-size: 13px;
}

.code-demo {
  margin-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 12px;
}

.tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 8px;
}

.tabs button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  padding: 4px 12px;
  font-size: 13px;
  cursor: pointer;
}

.tabs button.active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.code-demo pre {
  max-height: 360px;
  overflow: auto;
}
</style>
