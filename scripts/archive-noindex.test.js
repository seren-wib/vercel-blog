/* eslint-disable @typescript-eslint/no-require-imports -- next.config.js is CommonJS */
const assert = require('node:assert/strict')
const { describe, it } = require('node:test')

const ARCHIVE_HOST = 'archive.kibotos.dev'

function headerValue(rule, key) {
  return (rule.headers || []).find((header) => header.key === key)?.value
}

describe('archive host noindex', () => {
  it('adds X-Robots-Tag: noindex only for archive.kibotos.dev', async () => {
    const config = require('../next.config.js')()
    const rules = await config.headers()
    const noindex = rules.filter((rule) => headerValue(rule, 'X-Robots-Tag') === 'noindex')

    assert.equal(noindex.length, 1)
    assert.deepEqual(noindex[0].has, [{ type: 'host', value: ARCHIVE_HOST }])

    for (const rule of rules) {
      if (rule === noindex[0]) continue
      assert.equal(headerValue(rule, 'X-Robots-Tag'), undefined)
      const hosts = (rule.has || []).filter((condition) => condition.type === 'host')
      assert.equal(
        hosts.some((condition) => condition.value === 'kibotos.dev'),
        false
      )
    }
  })
})
