import { describe, expect, it } from 'vitest'
import { canonicaliseUrl, isValidUrl, normaliseUrl } from '../src/url'

describe('url helpers', () => {
  it('canonicalises host case, default ports and trailing slashes', () => {
    expect(canonicaliseUrl('https://Example.COM:443/path/')).toBe('https://example.com/path')
    expect(canonicaliseUrl('example.com')).toBe('https://example.com')
    expect(canonicaliseUrl('http://example.com:80/a?b=c')).toBe('http://example.com/a?b=c')
  })

  it('rejects non-http(s) and invalid URLs', () => {
    expect(canonicaliseUrl('ftp://example.com')).toBe('')
    expect(canonicaliseUrl('not a url')).toBe('')
    expect(canonicaliseUrl('')).toBe('')
  })

  it('distinguishes validation from normalisation', () => {
    expect(isValidUrl('https://example.com')).toBe(true)
    expect(isValidUrl('mailto:test@example.com')).toBe(false)
    expect(normaliseUrl('example.com')).toBe('https://example.com')
    expect(normaliseUrl(' https://example.com ')).toBe('https://example.com')
  })
})